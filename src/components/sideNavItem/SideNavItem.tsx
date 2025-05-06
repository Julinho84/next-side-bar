import { MouseEventHandler } from "react";
import Image from "next/image";
import { formatCurrency, mapComponentNames } from "@/utils";
import Product from "@/domain/Product";
import { Button } from "../ui/button";




export default function SideNavItem({item,staticPath,delEvent,quantityEvent}:
    {item:Product,staticPath:string
    ,delEvent:(item:Product)=>MouseEventHandler<HTMLButtonElement>,
    quantityEvent:(plus:number,quantity:number,priceStatic:number,item:Product)=>MouseEventHandler<HTMLButtonElement>}) {
    
    const priceItemProd = item.priceOffert > 0 ? item.priceOffert : item.price;


    return ( 
            <li className="flex flex-col py-2 rounded-md border-1 border-ring-100 px-2 bg-background shadow-sm">
              <div className="flex flex-row justify-between">
                <div className="size-24 shrink-0 overflow-hidden rounded-md">
                  <Image className="size-full object-cover" 
                      src={`${staticPath}${item.urlImage}`} 
                      alt={item.name} width={100} height={40}/>
                </div>
                <div 
                    className="flex flex-col
                    justify-between
                    text-right text-base font-medium text-foreground-900">
                      <h6 className="basis-1.5">{item.nameShort}</h6>
                      <p className="basis-1.5">{`${formatCurrency({value:item.priceOffert?item.priceOffert:item.price,symbol:item.money, fix: 2})}`}</p>
                    </div>
              </div>
              <div className="grid grid-cols-2 my-2">
              { item.selectAddional == undefined ? <></>:
                            Object.keys({...item.selectAddional}).length > 0 ?
                              <>
                                      {
                                          item.selectAddional['talla'] != undefined  ? item.selectAddional['talla'] &&
                                          <p className="justify-self-end">{`Talla: ${item.selectAddional['talla']}`}</p>
                                          :<></>
                                      }
                                      {
                                          item.selectAddional['color'] != undefined  ? item.selectAddional['color'] &&
                                          <div className="justify-self-end">Color: &nbsp;&nbsp;
                                            <span style={{backgroundColor: mapComponentNames.get(item.selectAddional['color'])}}>
                                                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;	 
                                          </span>    
                                          </div>:
                                          <></>
                                      }
                              </>
                            :<></>
                } 
              </div>
              <div className="flex flex-row items-center justify-end gap-2">
                  <Button variant={"outline"} className="rounded-md" 
                      onClick={delEvent(item)}>
                        <div className="d-flex align-items-center justify-content-center">
                          <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img" className="icon" width="20px" height="20px" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M7 21q-.825 0-1.412-.587T5 19V6q-.425 0-.712-.288T4 5t.288-.712T5 4h4q0-.425.288-.712T10 3h4q.425 0 .713.288T15 4h4q.425 0 .713.288T20 5t-.288.713T19 6v13q0 .825-.587 1.413T17 21zM17 6H7v13h10zm-7 11q.425 0 .713-.288T11 16V9q0-.425-.288-.712T10 8t-.712.288T9 9v7q0 .425.288.713T10 17m4 0q.425 0 .713-.288T15 16V9q0-.425-.288-.712T14 8t-.712.288T13 9v7q0 .425.288.713T14 17M7 6v13z"></path>
                          </svg>
                        </div>
                  </Button> 
                  <div className="flex items-center rounded-md">
                        <Button variant={"outline"} onClick={quantityEvent(-1,item.quantity?item.quantity:0,priceItemProd,item)}>
                          <div className="flex text-dark justify-center" >
                              <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img" className="icon" style={{width: '20px',height:'20px'}}  viewBox="0 0 24 24">
                              <path fill="currentColor" d="M18 12.998H6a1 1 0 0 1 0-2h12a1 1 0 0 1 0 2"></path>
                              </svg>
                          </div>
                        </Button>
                        <span className="text-center content-center" style={{height: '42px', width: '64px'}}>
                            {item.quantity}
                        </span>
                        <Button variant={"outline"} onClick={quantityEvent(1,item.quantity?item.quantity:0,priceItemProd,item)}>
                          <div className="flex text-dark justify-center">
                              <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img" className="icon" style={{width: '20px',height:'20px'}} viewBox="0 0 24 24">
                              <path fill="currentColor" d="M18 12.998h-5v5a1 1 0 0 1-2 0v-5H6a1 1 0 0 1 0-2h5v-5a1 1 0 0 1 2 0v5h5a1 1 0 0 1 0 2"></path>
                              </svg>
                          </div>
                        </Button>
                  </div>
              </div>
              <div className="grid grid-cols-2 my-2">
                 <p className="justify-self-start">{`Subtotal: `}</p>
                 <p className="justify-self-end">{`${formatCurrency({value:item.subtotal?item.subtotal:0,symbol:item.money, fix: 2})}`}</p>
              </div>
            </li>
      );
}