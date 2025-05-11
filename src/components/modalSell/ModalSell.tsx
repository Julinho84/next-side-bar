import { useEffect, useState } from "react";
import {mapComponentCountries, contactData} from "@/utils";
import { Input } from "@/components/ui/input"
import { BsWhatsapp } from "react-icons/bs";
import Link from "next/link";
import BuyCart from "@/domain/BuyCart";
import Product from "@/domain/Product";
import ComboBox from "@/components/combo/Combo";
import { useDialogWidth } from "@/context/DialogContext";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";


export default function ModalSell() {
        const urlWhatsapp = process.env.NEXT_WHATSAPP;
        
        const { setIsSettingsOpen } = useDialogWidth();
        const [phone, setPhone] = useState<string>('');
        const [codeCountry, setCodeCountry] = useState<string>('');
        const [name, setName] = useState<string>('');
        const [message, setMessage] = useState<string>('');
        const [enableButtonWhatsApp, setEnableButtonWhatsApp] = useState<boolean>(false);
        
        const { data: contact, isLoading } = 
            useQuery(
                { queryKey: ['contactData']
                , queryFn: () => contactData('contactData') 
                , initialData: undefined}
            );


        useEffect(() => {
            return () => {
            setValues();
            };
        }, []);
        
        useEffect(() => {
            if(phone.length > 8 && name.length >1) {
                setEnableButtonWhatsApp(true);
            }
        }
        ,[phone,name]);

     

        const setValues = () =>{
            setPhone('');
            setCodeCountry('');
            setName('');
            setEnableButtonWhatsApp(false);
        }


        const handleCloseDispatch = () => {
            const phoneOwner = contact?.phone || (process.env.NEXT_PHONE_VITRINEAME || '');
            const shopping = contact?.shopping || (process.env.NEXT_NAME_VITRINEAME || '');
            let message:string= `👋 Hola%20*${shopping}*,%20soy%20*${name}*%20y%20estoy%20interesado%20en:%0a`; 
            const cartBuy = sessionStorage.getItem('cartBuy');
            const buycart:BuyCart = cartBuy ? JSON.parse(cartBuy) : null;
              if (buycart != null)  {   
                  if (buycart.items.length>0) {
                    const listItem:Product[] = buycart.items;
                    message = listItem.reduce((acc: string, item: Product,index:number) => {
                        if (item.selectAddional !== undefined) {
                            const detalleAditional:string = Object.keys({...item.selectAddional})
                                            .reduce((acc: string, value: string) =>`${acc}, ${value}: ${item.selectAddional![value]}`,'');
                            return `${acc} %0a ${index + 1}.📦%20${item.name}${detalleAditional},%20cantidad:%20${item.quantity}.`;
                        } else {
                            return `${acc} %0a ${index + 1}.📦%20${item.name},%20cantidad:%20${item.quantity}.`;
                        }
                    }
                    , message);
                  }
              }
            message = `${message}%0a%0a📱 Favor%20contactarse%20conmigo%20%20a%20la%20brevedad.`
            const textUrimessage = `${urlWhatsapp}phone=${phoneOwner}&text=${message}`;
            console.log(textUrimessage);  
            setMessage(textUrimessage);
            setValues();
            
        };
        const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
            const value = event.target.value.replace(/[^a-zA-Z\s]/g, ''); 
            setName(value);
        };

        const handlePhoneChange = (event: React.ChangeEvent<HTMLInputElement>) => {
            const value = event.target.value.replace(/\D/g, ''); 
            if (value.length <= 9) {
                setPhone(value);
              }
        };

        const handleCloseDialog = (event: React.MouseEvent<HTMLButtonElement>) => {
            event.preventDefault();
            setIsSettingsOpen(false);
        };

        return (
            <>
              <div className="flex flex-col gap-4 py-4 place-items-center">
                    <div className="flex gap-4 w-full">
                        <Input id="name" value={name}  placeholder="Introduzca su nombre" className="place-self-end placeholder:text-foreground-500" onChange={handleNameChange} />
                    </div>
                    <div className="flex gap-4 min-w-full">
                        <ComboBox mapValues={mapComponentCountries} 
                                  value={codeCountry} 
                                  setValue={setCodeCountry}
                                  placeholder={"codigo pais"}
                                  placeholderFinder={"Buscar Pais..."}
                                  notElementsFound={"Codigo no encontrado"}/>
                        <Input id="username" value={phone} placeholder="Introduzca su numero" className="min-w-[50%] placeholder:text-foreground-500" onChange={handlePhoneChange} />
                    </div>
                    <Button type="button"
                            variant={"link"}
                            onClick={handleCloseDialog}>
                            Seguir Vitrineando
                        </Button>
                        <Link href={!enableButtonWhatsApp? message:'#'} 
                            className={`flex bg-success text-background 
                                    max-w-[80%] gap-3 rounded-md 
                                    items-center 
                                    shadow-xs 
                                    hover:bg-success/80 
                                    h-9 px-4 py-2 has-[>svg]:px-3
                                    sm:h-8 
                                    sm:gap-1.5 
                                    sm:px-3 
                                    sm:has-[>svg]:px-2.5
                                    lg:h-10 
                                    lg:px-6
                                    lg:has-[>svg]:px-4
                                    icon:size-9
                                    ${enableButtonWhatsApp? 
                                        `hover:cursor-pointer hover:bg-success-600`:
                                        `opacity-50 hover:cursor-not-allowed` 
                                        }
                                    `} 
                            onClick={enableButtonWhatsApp? 
                                handleCloseDispatch:((e)=>{ e.preventDefault(); return false;}) } target="_blank" passHref={true}>
                            <BsWhatsapp/>Contactar Vendedor
                        </Link>
              </div>
            </>);
    }