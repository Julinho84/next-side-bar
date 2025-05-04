// Desc: SideNav component
// Date: 24th Feb 2025
import { useEffect, useState } from "react";
import { useAppDispatch,useAppSelector } from '@/store';
import SideNavItem from "@/components/sideNavItem/SideNavItem";
import BuyCart from "@/domain/BuyCart";
import { CartActionsSaga } from '@/store/sagas/cart';
import Product from "@/domain/Product";

export default function SideNav({staticPath}:{staticPath:string}) {
    const dispatch = useAppDispatch();
    const {items:listaProductosReducer} = useAppSelector(
         (store) => store.CartReducer,
    );

    const deleteEventItem = (item:Product) => (e: React.MouseEvent<HTMLButtonElement>) => {
      dispatch(CartActionsSaga.delBuy(item));
      e.preventDefault()
    }

    const quantityEvent = (plus:number,quantity:number,priceStatic:number,item:Product) => (e: React.MouseEvent<HTMLButtonElement>) => {
              e.preventDefault();
              if (quantity + plus < 1){
                return;
              }
              const quantityPlus = quantity + plus;
              const subtotal = priceStatic * (quantityPlus);
              item.quantity = quantityPlus;
              item.subtotal = subtotal;
              dispatch(CartActionsSaga.updBuy(item));
    }

    const [listarProductos, setListarProductos] = useState<Product[]>([]);

    const orderNames = (a:Product, b:Product) => {
      if ((a.composeName || a.nameShort) > (b.composeName || b.nameShort)) { return 1; }
      if ((a.composeName || a.nameShort) < (b.composeName || b.nameShort)) { return -1; } 
      return 0;
    }

useEffect(() => {
  const cartBuy = sessionStorage.getItem('cartBuy');
  const buycart:BuyCart = cartBuy ? JSON.parse(cartBuy) : null;
  if (buycart != null)  {
      setListarProductos(buycart.items.toSorted(orderNames));
  }
  return () => {
  };
}, [listaProductosReducer]);

  
  return (
    <>
                          <div className="mt-2 px-4">
                            <ul className="flex flex-col list-unstyled mb-0 gap-4">
                            {
                          listarProductos.length <= 0 ? 
                            <></>
                          : listarProductos.map((item, index) => (
                                  <SideNavItem key={index} item={item} staticPath={staticPath} delEvent={deleteEventItem} quantityEvent={quantityEvent}/>
                                   ))
                                } 
                            </ul>
                          </div>
          </>);
}
