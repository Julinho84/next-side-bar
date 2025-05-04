
import CardProduct from "@/components/cardProduct/CardProduct";
import Product from "@/domain/Product";
import { Card, CardContent } from "../ui/card";


export default function GridProduct(
  {listproduct,staticPathSite,staticPathImage
    ,statichrefProduct,extension}:
    {listproduct:Array<Product>
     ,staticPathSite:string
     ,staticPathImage:string
     ,statichrefProduct:string
     ,extension:string
    }) {   
    return (
                            <div className="grid min-h-full sm:max-2xl:grid-cols-3 2xl:grid-cols-3 grid-cols-2 gap-2 py-3 w-full">
                                {
                                    listproduct?.length <= 0 ? (
                                      <h1 className="col-span-full place-self-center max-h-full text-background-50">😭Lo sentimos no tenemos el producto</h1>
                                      ) : (
                                        <>
                                          { listproduct.map((prodSumary, index) => (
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
    ); 
}