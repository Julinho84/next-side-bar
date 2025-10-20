import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  useSidebar
} from "@/components/ui/sidebar"
import { useAppSelector } from '@/store';
import { useEffect, useState } from "react";
import SideNav from "@/components/sideNav/SideNav";
import SideNavFoot from "@/components/sideNavFoot/SideNavFoot";
import BuyCart from "@/domain/BuyCart";
import { useScreenWidth } from "@/context/ScreenWidthContext";
 
export function AppSidebar(
  { staticPath, ...props }: {
    staticPath: string
  } & React.ComponentProps<typeof Sidebar>
)
 {

  const { open, setOpen,openMobile,setOpenMobile } = useSidebar();
  
  const {screenWidth} = useScreenWidth();
  const isSmaller:boolean = screenWidth < 640 ? true : false;

  const {items:listaProductosReducer} = useAppSelector(
    (store) => store.CartReducer,
  );

  const handleCloseClick =  (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    if (isSmaller) {
      setOpenMobile(!openMobile);
    } else {  
      setOpen(!open);
    }
  }

  const [subTotalNav, setSubTotalNav] = useState<number>(0);
  const [subTotalMoneda, setSubTotalMoneda] = useState<string>('');

  useEffect(() => {
    const cartBuy = sessionStorage.getItem('cartBuy');
    const buycart:BuyCart = cartBuy ? JSON.parse(cartBuy) : null;
    if (buycart != null)  {
        setSubTotalMoneda('');
        setSubTotalNav(0);      
        if (buycart.items.length>0) {
          setSubTotalMoneda(buycart.items[0].money);
          setSubTotalNav(buycart.total);
        }
    }
    return () => {
      setSubTotalMoneda('');
      setSubTotalNav(0);     
    };
  }, [listaProductosReducer]);


  return (
    <Sidebar {...props}>
      <SidebarHeader className="border-b">
      <div className="flex items-start justify-between">
                <h2 className="text-lg font-medium text-gray-900" id="slide-over-title">Carrito de Compra</h2>
                <div className="ml-3 flex h-7 items-center">
                  <button type="button" 
                  className="relative -m-2 p-2 text-border-400 hover:text-ring-500"
					              onClick={handleCloseClick}>
                    <span className="absolute -inset-0.5"></span>
                    <span>X</span>
                  </button>
                </div>
              </div>
      </SidebarHeader>
      <SidebarContent className="overflow-y-auto">
        <SideNav staticPath={staticPath} />
      </SidebarContent>
      <SidebarFooter className="p-4">
        <SideNavFoot subtotal={subTotalNav} moneda={subTotalMoneda} />
      </SidebarFooter>
    </Sidebar>
  )
}
