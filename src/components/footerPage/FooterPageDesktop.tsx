import { useRouter } from "next/navigation";
import { useAppSelector } from '@/store';
import { useEffect, useState } from "react";
import BuyCart from "@/domain/BuyCart";
import { ShoppingBag } from "lucide-react"
import { Button } from "../ui/button";
import { useSidebar } from "@/components/ui/sidebar"

export default function FooterPageDesktop(
  {extension}:
  {extension:string}) {

  const { open, setOpen } = useSidebar();
  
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

  //const dispatch = useAppDispatch();
  const router = useRouter();
  const delivery = `${process.env.IS_PROD?.toLowerCase() === 'true'? '/delivery.html': '/delivery'}`;
  const nosotrosIndex = `${process.env.IS_PROD?.toLowerCase() === 'true'? '/about.html': '/about'}`;
  const questions = `${process.env.IS_PROD?.toLowerCase() === 'true'? '/questions.html': '/questions'}`;
  const privateData = `${process.env.IS_PROD?.toLowerCase() === 'true'? '/privateData.html': '/privateData'}`;
  const contact = `${process.env.IS_PROD?.toLowerCase() === 'true'? '/contact.html': '/contact'}`;

  const handleClick = (url:string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    router.push(url)
  }

  const handleBuyClick =  (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    setOpen(!open)
  }
  
  return (
    <>
     <div className="flex right-0 fixed bottom-0 z-50 px-10 mb-10">
      <Button
            variant={"buy"}
            className={`flex 
              flex-col 
              items-center
              py-12 px-3 rounded-[50%]
              ${itemsCount === 0 ? '':'hover:cursor-pointer'}`}
            disabled={itemsCount === 0}
            onClick={handleBuyClick}
          >
            <div className="icon text-xl">
              <ShoppingBag />
              {itemsCount > 0 && (
                <span className="mr-15 absolute bg-foreground text-background font-bold rounded-full flex items-center justify-center top-0 right-0 transform translate-x-1/2 -translate-y-1/2 text-sm w-10 h-10">
                  {itemsCount}
                </span>
              )}
            </div>
            <div className="text-xl">Comprar</div>
          </Button>
     </div>
     <nav className="static flex flex-col gap-4 bg-foreground w-full mt-5">
      <div className="flex justify-center gap-15 mt-5">
       <a
          className="flex flex-col items-center text-center cursor-pointer text-sm"
          href={`${nosotrosIndex}`}
          onClick={handleClick(`${nosotrosIndex}`)}
        >
            <h4 className="text-background">Quienes Somos</h4>
        </a>
        <a
          className="flex flex-col items-center text-center cursor-pointer text-sm"
          href={`${questions}`}
          onClick={handleClick(`${questions}`)}
        >
            <h4 className="text-background">Preguntas frecuentes</h4>
        </a>
        <a
          className="flex flex-col items-center text-center cursor-pointer text-sm"
          href={`${privateData}`}
          onClick={handleClick(`${privateData}`)}
        >
            <h4 className="text-background">Política de privacidad</h4>
        </a> <a
          className="flex flex-col items-center text-center cursor-pointer text-sm"
          href={`${contact}`}
          onClick={handleClick(`${contact}`)}
        >
            <h4 className="text-background">Contacto</h4>
        </a>
      </div>
      <div className="flex justify-center gap-15 mb-3">
        <h4 className="text-background">© 2023 - All Rights - Todos los derechos reservados Vitrineame Spa</h4>
      </div>
    </nav>
    </>
  );
}
