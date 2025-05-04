import { useRouter } from "next/navigation";
import { useAppSelector } from '@/store';
import { useEffect, useState } from "react";
import BuyCart from "@/domain/BuyCart";
import { useSidebar } from "@/components/ui/sidebar"
import Link from "next/link";
import { Button } from "../ui/button";
import { ShoppingBag,CircleHelp } from "lucide-react"


export default function FooterPageSmall(
  {extension}:
  {extension:string}) {

  const { openMobile, setOpenMobile } = useSidebar();
  
  const {items} = useAppSelector(
        (store) => store.CartReducer,
  );

  const [itemsCount, setItemsCount] = useState<number>(0);
  
  useEffect(() => {
                const cartBuy = sessionStorage.getItem('cartBuy');
                const buycart:BuyCart = cartBuy ? JSON.parse(cartBuy) : null;
                if (buycart != null)  {
                  if (buycart.items.length == 0){
                    setItemsCount(0);
                  }
                  else if (buycart.items.length > 0) {
                      setItemsCount(buycart.items.length);
                  }
                }
    }, [items]);

  const router = useRouter();
  const questions = `${process.env.IS_PROD?.toLowerCase() === 'true'? '/questions.html': '/questions'}`;
  
  const handleClick = (url:string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    router.push(url)
  }

  const handleBuyClick =  (e: React.MouseEvent<HTMLElement>) => {
    setOpenMobile(!openMobile);
    e.preventDefault();
  }
  
  return (
    <>
    <nav className="flex items-center z-50">
     <div className="flex fixed bottom-0 right-0 mx-5 mb-5">
        <div className={`flex 
              items-center 
              gap-2
              relative 
              `}>
          <Button
            variant={"buy"}
            className={`flex 
              flex-col 
              items-center
              -px-0.5
              py-9 rounded-[50%]
              ${itemsCount === 0 ? '':'hover:cursor-pointer'}`}
            disabled={itemsCount === 0}
            onClick={handleBuyClick}
            >
            <div className="icon">
              <ShoppingBag className={`h-40 w-40`} />
              {itemsCount > 0 && (
                <span className="mr-5 absolute bg-foreground text-background font-bold rounded-full flex items-center justify-center top-0 right-0 transform translate-x-1/2 -translate-y-1/2 text-sm w-10 h-10">
                  {itemsCount}
                </span>
              )}
            </div>
            <div className="text-lg">Comprar</div>
          </Button>
        </div>
     </div>
     <div className="flex fixed bottom-0 left-0  px-5 mb-5">
        <div className={`flex 
              items-center 
              gap-2
              relative 
              `}>
          <Link
            className={`flex 
            flex-col 
            items-center 
            hover:cursor-pointer
            border-1
            p-2
            rounded-[50%] 
            shadow-md
            border-foreground-900 
            bg-input`}
            href={`${questions}`}
            onClick={handleClick(`${questions}`)}
          >
            <div className="icon text-xl">
              <CircleHelp />
            </div>
            <div className="text-xl">Dudas</div>
          </Link>
        </div>
     </div>
    </nav>
    </>
  );
}
