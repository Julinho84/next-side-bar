import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { rangeOfNumbers } from "@/utils";
import { useEffect, Dispatch, SetStateAction } from "react";
import Product from "@/domain/Product";


export default function PageGridProduct(
    {listprodSumary,state,setState,limitd}:
    {listprodSumary:Array<Product>
     ,state:any,setState:Dispatch<SetStateAction<{
          data: Array<Product>;
          limit: number;
          activePage: number;
      }>>
      ,limitd:number
    }) {   
      
      const numberItem = listprodSumary.length;
      const totalPages = Math.ceil(numberItem/limitd);
      let itemShort:Array<Product> = listprodSumary.slice(0,  state.limit);
      
      useEffect(() => {
              setState((prev) => ({
                ...prev,
                data: itemShort
              }));
      // Cleanup function to reset state when component unmounts
        return () => {
                setState({
                  data: [],
                  limit: limitd,
                  activePage: 1
                });
               };
      }, []);
      

      
      const handlePageChange = (pageNumber:number) => (e:React.MouseEvent<HTMLElement>) => {
          if (pageNumber < 1 || pageNumber > totalPages){
            return;
          }
          if ( state.activePage == pageNumber) {
            return;
          }
          setState((prev) => ({ ...prev, activePage: pageNumber }));
          
          if (listprodSumary.length > 0)  {
            let pageControlIni:number = 0;
            let pageControlFin:number = 0;

            if (pageNumber == totalPages) {
              pageControlIni = (pageNumber - 1) * state.limit;
              pageControlFin = listprodSumary.length;
            } 
            else if (pageNumber != state.activePage) {
              pageControlIni = (pageNumber - 1) * state.limit ;
              pageControlFin = pageControlIni + state.limit;
            }

            itemShort = listprodSumary.slice(pageControlIni, pageControlFin);

           setState((prev) => ({
             ...prev,
             data: itemShort
           }));
          }
      };

    return (<>
                            { (totalPages > 1) ?
                            <Pagination>
                            <PaginationContent>
                              <PaginationItem>
                                <PaginationPrevious 
                                 onClick={handlePageChange(state.activePage - 1)} 
                                 className={state.activePage === 1 ? "pointer-events-none opacity-50" : ""} />
                              </PaginationItem>
                               {(rangeOfNumbers(0,totalPages).map( (_,index) =>
                                   <PaginationItem key={index}>
                                   <PaginationLink href="#"
                                     className="text-decoration-none"
                                     isActive={index + 1 === state.activePage}
                                     key={index + 1} 
                                     onClick={handlePageChange(index + 1)}>
                                     {index + 1}
                                     </PaginationLink>
                                   </PaginationItem>
                                ))}
                              <PaginationItem>
                                <PaginationNext 
                                href="#"
                                onClick={handlePageChange(state.activePage + 1)} 
                                className={state.activePage === totalPages ? "pointer-events-none opacity-50" : ""}
                                />
                              </PaginationItem>
                            </PaginationContent>
                          </Pagination>
                            :<></>
                            }
        </>                    
    ); 
}