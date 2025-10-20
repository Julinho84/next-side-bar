import CardProduct from "@/components/cardProduct/CardProduct";
import { useEffect, useState } from "react";
import PageGridProduct from "../pageGridProduct/PageGridProduct";
import Product, { initProduct } from "@/domain/Product";
import { useSearchParams } from 'next/navigation'
import { useScreenWidth } from "@/context/ScreenWidthContext";
import { Card, CardContent } from "../ui/card";


export default function GridProductPages(
  {listproduct,staticPathSite,staticPathImage
    ,statichrefProduct,extension}:
    {listproduct:Array<Product>
     ,staticPathSite:string
     ,staticPathImage:string
     ,statichrefProduct:string
     ,extension:string
    }) {   
      const [listproductFilter,setListproductFilter] = useState<Array<Product>>(listproduct);
      const searchParams = useSearchParams();
      const {screenWidth } = useScreenWidth();
      const search: string = searchParams.get('search') ?? '';
      const limitd = screenWidth > 640 ? parseInt(process.env.NEXT_PAGINATION ?? "1") 
                                        : parseInt(process.env.NEXT_PAGINATION_SMALL ?? "1");

     useEffect(() => {
                if (search) {
                  const inputValue = search.trim().toLowerCase();
                  const inputLength = inputValue.length;
                  const newList = listproduct.filter(product =>
                                      product.name.toLowerCase()
                                      .normalize("NFD")
                                      .replace(/\u0300 \u836f/g,"")
                                      .slice(0, inputLength) === inputValue);
                  setListproductFilter(newList);
                  setState({data:newList,limit:limitd,activePage:1});
                };
                return () => {
                  setListproductFilter([]);
                  setState({data:[],limit:0,activePage:1});
                };
      }, [search]);


      
      const [state, setState] = useState({
        data: [] as Array<Product>,
        limit: limitd,
        activePage: 1
      });
      
    return (<div className="flex flex-col gap-2">
                            <div className="grid min-h-full sm:max-lg:grid-cols-3 lg:grid-cols-3 xl:max-2xl:grid-cols-4 2xl:grid-cols-4 grid-cols-2 sm:max-2xl:gap-4 2xl:gap-4 gap-2">
                                {
                                    state.data?.length <= 0 ? (
                                    <h1 className="col-span-full place-self-center max-h-full text-background-50">😭Lo sentimos no tenemos el producto</h1>
                                      ) : (
                                        <>
                                          { state.data.map((prodSumary, index) => (
                                            <Card key={index} className="col">
                                              <CardContent>
                                                <CardProduct staticPathSite={staticPathSite} 
                                                product={prodSumary}  staticHrefProduct={statichrefProduct} 
                                                staticPathImages={staticPathImage} extension={extension}  />
                                              </CardContent>
                                            </Card>
                                              )
                                      )}   
                                    </>     
                                  )
                                }
                              </div>
                            <div className="flex">
                              <PageGridProduct listprodSumary={listproductFilter} state={state} setState={setState} limitd={limitd}  />
                            </div>
        </div>                    
    ); 
}