import BuyCart,{initStateBuyCart} from '@/domain/BuyCart';
import Product from '@/domain/Product';
import { createSlice, PayloadAction, CaseReducer } from '@reduxjs/toolkit';


const addItem: CaseReducer<BuyCart, PayloadAction<Product>> =
 (state:BuyCart, action: PayloadAction<Product>) => {
    state.items.push(action.payload);
 };

 const delItem: CaseReducer<BuyCart, PayloadAction<Product>> =
 (state:BuyCart, action: PayloadAction<Product>) => {
   state.items = state.items.filter( (item:Product) => 
        (item.composeName || item.nameShort)  !== (action.payload.composeName || action.payload.nameShort));
 };

 const updItem: CaseReducer<BuyCart, PayloadAction<Product>> =
 (state:BuyCart, action: PayloadAction<Product>) => {
   const newList = state.items.filter( (item:Product) => 
        (item.composeName || item.nameShort) !== (action.payload.composeName || action.payload.nameShort));
   newList.push(action.payload);
   state.items = newList;
 };

 const setBuyCart: CaseReducer<BuyCart, PayloadAction<BuyCart>> =
 (state:BuyCart, action: PayloadAction<BuyCart>) => {
    state = action.payload;
 };

 const setTotal: CaseReducer<BuyCart, PayloadAction<number>> =
 (state:BuyCart, action: PayloadAction<number>) => {
    state.total = action.payload;
 };
/**
 * Conexión
 */
const CartReducer = createSlice({
  name: 'cartSlice',
  initialState: initStateBuyCart,
  reducers: {
    addItem,setTotal,setBuyCart,delItem,updItem
  },
});

export const CartActions = {
  ...CartReducer.actions,
};

export default CartReducer.reducer;
