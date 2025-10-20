import { formatCurrency } from "@/utils";
import { useAppDispatch,useAppSelector } from '@/store';
import { ModalActionsSaga } from "@/store/sagas/modal";
import { useState,useEffect } from "react";
import BuyCart from "@/domain/BuyCart";
import { Button } from "../ui/button";
import { useDialogWidth } from "@/context/DialogContext";
import { useSidebar } from "@/components/ui/sidebar"
import { useScreenWidth } from "@/context/ScreenWidthContext";

export default function SideNavFoot({subtotal,moneda}:{subtotal:number,moneda:string}) {

    const {items} = useAppSelector(
                (store) => store.CartReducer,
    );
    const { openMobile,open, setOpenMobile,setOpen } = useSidebar();

    const [disabledButton, setDisabledButton] = useState<boolean>(true);
    const { setIsSettingsOpen } = useDialogWidth();
    const { screenWidth } = useScreenWidth();
    const isSmaller:boolean = screenWidth < 640 ? true : false;

    useEffect(() => {
            const cartBuy = sessionStorage.getItem('cartBuy');
            const buycart:BuyCart = cartBuy ? JSON.parse(cartBuy) : null;
            if (buycart != null)  {
                if(buycart.items.length == 0){
                    setDisabledButton(true);
                    return;
                }
                else if (buycart.items.length > 0) {
                    setDisabledButton(false);
                    return;
                }
            } 
    },[items]);

    const eventShowModal = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if(isSmaller) {
            setOpenMobile(!openMobile);
        } else {
          setOpen(!open);
        }
        setIsSettingsOpen(true);
    };

    return (                                  
      <div className="bottom-0 w-full right-0 p-3">
      <div className="flex justify-between  font-medium pb-3">
        <div className="mb-0">
          <h6 className="font-bold">Total</h6>
        </div>
        <div className="mb-0">
          <h6 className="font-bold">{formatCurrency({ value: subtotal, symbol: moneda, fix: 2 })}</h6>
        </div>
      </div>
      <div className="flex justify-between">
        <Button
          type="button"
          variant={"link"}
          disabled={disabledButton}
          className={`flex-grow ${
            disabledButton ? "" : "hover:bg-info-600"
          }`}
          onClick={eventShowModal}
        >
          Preparar pedido
        </Button>
      </div>
    </div>
      );
}