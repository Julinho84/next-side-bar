import { formatCurrency,mapComponentNames } from "@/utils";
import  Product  from '@/domain/Product';
import { useAppDispatch } from "@/store";
import { CartActionsSaga } from '@/store/sagas/cart';
import { ReactElement, useEffect, useState } from "react";
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button";
import ComboBox from "@/components/combo/Combo";
import { ShoppingBasket } from 'lucide-react';
import LoadingSpinner from "../spinner/LoadingSpinner";



  export default function CardProductDetails({
    product,className
  }:{ product: Product
    , className?:string
   }
  ) {

    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
      // Set a delay of 2 seconds (2000ms)
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 3000);
  
      // Cleanup the timer when the component unmounts
      return () => clearTimeout(timer);
    }, []);

    const [selectSize,setSelectSize] = useState<string>('');
    const [selectColor,setSelectColor] = useState<string>('');

    const dispatch = useAppDispatch();

    const mapSizes:Map<string,ReactElement> = (product.sizes && new Map<string,ReactElement>(product.sizes!
                                          .map((item) =>
                                            [item, (<><p>{item}</p></>)])))
                                            || new Map<string,ReactElement>([['',<></>]]);
    mapSizes.set('',<><p>Sin talla</p></>);

    const mapColors = (product.colors && new Map<string,ReactElement>(product.colors!
                                          .map((item) =>
                                           [item, 
                                           <><div style={{
                                            ...{ backgroundColor: `${mapComponentNames.get(item)}`, border: '0', cursor: 'pointer' },
                                            ...(item === selectColor ? { border: '3px solid var(--primary)' } : {})
                                          }}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>{item}</>])))
                                          || new Map<string,ReactElement>([['',<></>]]);
    
    mapColors.set('',<><p>Sin color</p></>);
    
    
   
    const addItem = (item:Product) => (e: React.MouseEvent<HTMLButtonElement>) => {
              e.preventDefault();
              item.selectAddional = { color:selectColor, talla:selectSize};
              const composeNameJoin:string = Object.keys({...item.selectAddional}).reduce((acc: string, value: string) => {
                                      return `${acc}-${item.selectAddional![value]}`;
              }, '');
              item.composeName = Object.keys({...item.selectAddional}).length > 0? `${item.nameShort}${composeNameJoin}`:item.nameShort
              dispatch(CartActionsSaga.addBuy(item));
    };
    
    return ( 
      <>
         <div  className={cn(
                "m-3 sm:max-2xl:m-0 2xl:m-0",
                className
              )}>
          <h5>{product.name}</h5>
          <hr className="border-b-1 
                        m-1 
                        sm:max-lg:w-[70%]
                        lg:w-[80%]
                        xl:w-[90%]
                        2xl:w-[100%]
                         opacity-75"/>
          <div className="flex items-center gap-2">
             <h4 className="text-success">{`${formatCurrency({value:product.priceOffert,symbol:product.money,fix:2})}`}</h4>
             <h4 className="line-through opacity-50">{`${formatCurrency({value:product.price,symbol:product.money,fix:2})}`}</h4>
             <h4 className="text-destructive font-bold">{`(${product.percentageDesc}% off)`}</h4>  
          </div>
          <h6 className="my-3">Incluido los impuestos</h6>
          {  product.colors == undefined ? <></>
                : product.colors.length <= 0 ? 
                  <></>
                  :   <>
                      <h6 className="my-3">Colores</h6>
                       { product.colors.length > 6 ?
                            <ComboBox className={`flex`} mapValues={mapColors} 
                                    value={selectColor} 
                                    setValue={setSelectColor}
                                    placeholder={"colores"}
                                    placeholderFinder={"Buscar color..."}
                                    notElementsFound={"Color no existe"}/> :
                          <div className="grid sm:max-2xl:grid-cols-5 2xl:grid-cols-5 grid-cols-3 gap-1">
                            {product.colors!.map((item, index) => (
                            <div className="flex items-center rounded-lg hover:border-3 hover:border-primary" key={index} style={
                              {...(item === selectColor ? { border: '2px solid var(--primary)' } : {})}}>
                              <Button variant={'colors'} style={{
                                ...{ backgroundColor: `${mapComponentNames.get(item)}`, border: '0', cursor: 'pointer' },
                                ...(item === selectColor ? { border: '3px solid var(--primary)' } : {})
                              }} 
                                onClick={(e) => setSelectColor(item)}>
                                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;		    
                              </Button>
                            </div>
                            ))}
                          </div>
                        }
                      </>
              }
              { product.sizes == undefined ? <></>
                : product.sizes.length <= 0 ? 
                  <></>
                 :<> 
                    <h6 className="my-3">Seleccione Talla</h6>
                    { product.sizes.length > 6 ?
                        <ComboBox className={`flex`} mapValues={mapSizes} 
                                  value={selectSize} 
                                  setValue={setSelectSize}
                                  placeholder={"talla"}
                                  placeholderFinder={"Buscar talla..."}
                                  notElementsFound={"Talla no existe"}/> :
                      <div className="grid sm:max-2xl:grid-cols-5 2xl:grid-cols-5 grid-cols-3 gap-3">
                       {  
                          product.sizes!.map((item, index) => (
                            <Button key={index} variant={'outline'} onClick={(e) => setSelectSize(item)} 
                            style={item === selectSize ? 
                            { backgroundColor: 'var(--primary)',color:'var(--primary-foreground)'} : {}}>
                              {item}
                            </Button>
                          ))
                        }
                       </div>
                    }
                   </>
              }
              <div className="flex gap-4 my-3 ">
                    <Button variant={'destructive'}
                          className="rounded-md"
                          onClick={addItem(product)}>
                          <ShoppingBasket className={`h-40 w-40`} />
                          <span>Añadir</span>
                    </Button>
                    {/* <ButtonBudget data-color={buttonColorSell}
                          className="btn text-white rounded-3 flex-fill d-flex gap-2 bg-green"
                          onClick={eventShowModal(product)}>
                          <i className="bi bi-whatsapp me-2"></i>Lo Quiero ya!
                    </ButtonBudget> */}
              </div>
              <hr className="border-b-1 
                        m-1 
                        sm:max-lg:w-[70%]
                        lg:w-[80%]
                        xl:w-[90%]
                        2xl:w-[100%]
                        opacity-75"/>
              <div className="flex flex-col items-end                         
                        ">
                <h6 className="mb-2 
                              self-start
                              sm:max-2xl:self-center 
                              2xl:self-center
                              ">Detalle del producto</h6>
                {product.details ? product.details.split('\n').map((item, index) => 
                    <p key={index} className="text-wrap 
                    sm:max-lg:w-[70%]
                    lg:w-[80%]
                    xl:w-[90%]
                    2xl:w-[100%]
                    text-justify">{item}</p>
                ):<></>}
              </div>
        </div>
      </>);
  }