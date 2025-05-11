import { spawn, put, takeLatest,select,take,call,cps } from 'redux-saga/effects';
import { createAction, PayloadAction } from '@reduxjs/toolkit';
import { CartActions } from '@/store/actions/cart';
import {RootState} from '@/store';
import { SagaIterator } from 'redux-saga';
import BuyCart from '@/domain/BuyCart';
import Product from '@/domain/Product';

const addBuy = createAction<Product>('cartSlice/add');
const delBuy = createAction<Product>('cartSlice/del');
const updBuy = createAction<Product>('cartSlice/upd');
const setBuy = createAction<BuyCart>('cartSlice/set');

//yield call(console.log,`Elemento Encontado: ${JSON.stringify(findItem)}`);    

// obtener el state del cart
const store = (state:RootState) => state.CartReducer;

function validExistProductStorage(product:Product) : boolean {
  const cartBuy = sessionStorage.getItem('cartBuy');
  const buycart:BuyCart = cartBuy ? JSON.parse(cartBuy) : null;
  if (buycart != null)  {
    const {items:itemsNew} = buycart;
    const valor = itemsNew.find((item:Product) => item.composeName == product.composeName);
    return valor ? true : false;
  }
  return false;
}

function sumaTotal(listItems:Array<Product>): number {
    return listItems.reduce((acc: number, item: Product) => {
      return acc + (item.subtotal? item.subtotal:0);
    }, 0);
}

function deleteElement(listItems:Array<Product>,composeName:string): Array<Product> {
  return listItems.filter((item:Product) => (item.composeName || item.nameShort) !== composeName);
}

function findElement(listItems:Array<Product>,composeName:string): Product| undefined { 
  return listItems.find((item:Product) => (item.composeName || item.nameShort) == composeName);
}

function* upd(action:PayloadAction<Product>): SagaIterator<void> {
  if (sessionStorage.getItem('cartBuy')) {
    const cartBuy = sessionStorage.getItem('cartBuy');
    const buycart:BuyCart = cartBuy ? JSON.parse(cartBuy) : null;
    const {items:lsItems} = buycart;
    const findItem:Product = yield call(findElement, lsItems,action.payload.composeName || action.payload.nameShort);
    if (findItem != undefined)
    {
       const newList = yield call(deleteElement, lsItems,action.payload.composeName || action.payload.nameShort);
       yield newList.push(action.payload);
       const subMontoTotal = yield call(sumaTotal, newList);
       yield put(CartActions.updItem(action.payload));
       yield put(CartActions.setTotal(subMontoTotal));
       sessionStorage.setItem('cartBuy',JSON.stringify({items:newList,total:subMontoTotal}));
    }
  }
}


function* del(action:PayloadAction<Product>): SagaIterator<void> {
  if (sessionStorage.getItem('cartBuy')) {
    const cartBuy = sessionStorage.getItem('cartBuy');
    const buycart:BuyCart = cartBuy ? JSON.parse(cartBuy) : null;
    const {items:lsItems} = buycart;
    const  listNew = yield call(deleteElement,lsItems,action.payload.composeName || action.payload.nameShort);
    const subMontoTotal = yield call(sumaTotal, listNew);
    yield put(CartActions.delItem(action.payload));
    yield put(CartActions.setTotal(subMontoTotal));
    sessionStorage.setItem('cartBuy',JSON.stringify({items:listNew,total:subMontoTotal}));
  }
}

function* setBuyCart(action:PayloadAction<BuyCart>): SagaIterator<void> {
  yield put(CartActions.setBuyCart(action.payload));
  sessionStorage.removeItem('cartBuy');
}

function* add(action:PayloadAction<Product>): SagaIterator<void> {
  const {payload} = action;
  const addElement = {...payload,quantity:1,
                  subtotal:payload.priceOffert == 0? payload.price : payload.priceOffert};
  let {items:listItems} = yield select(store);
  const productSumaryExist:Product = yield listItems.find(
                (item:Product) => item.composeName == addElement.composeName);
  if (productSumaryExist) 
    return;
  const productSumaryExistStorage = yield call(validExistProductStorage,action.payload);
  if (productSumaryExistStorage) 
    return;
  listItems = [...listItems,addElement];
  yield put(CartActions.addItem(addElement));
  const subMontoTotal = yield call(sumaTotal, listItems);
  yield put(CartActions.setTotal(subMontoTotal));
  const {items} = yield select(store);
  if (sessionStorage.getItem('cartBuy')) {
    const cartBuy = sessionStorage.getItem('cartBuy');
    const buycart:BuyCart = cartBuy ? JSON.parse(cartBuy) : null;
    const {items:itemsNew} = buycart;
    itemsNew.push(addElement);
    const total = yield call(sumaTotal, itemsNew);
    yield put(CartActions.setBuyCart({items: itemsNew, total: total}));
    sessionStorage.setItem('cartBuy', JSON.stringify({items: itemsNew, total: total})); 
  } else {
    sessionStorage.setItem('cartBuy', JSON.stringify({items: items, total: subMontoTotal})); 
  }
}

export const CartActionsSaga = {
  addBuy,delBuy,updBuy,setBuy
};

function* watchFetchCart() {
  yield takeLatest(CartActionsSaga.addBuy.type, add);
  yield takeLatest(CartActionsSaga.delBuy.type, del);
  yield takeLatest(CartActionsSaga.updBuy.type, upd);
  yield takeLatest(CartActionsSaga.setBuy.type, setBuyCart);
}

export default function* rootSaga() {
  yield spawn(watchFetchCart);
}

