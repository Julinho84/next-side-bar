import Category from '@/domain/Category';
import Product from '@/domain/Product';
import { spawn } from '@/utils';
import Autoplay from "embla-carousel-autoplay"
import React, { Suspense, lazy } from 'react';
import LoadingSpinner from '@/components/spinner/LoadingSpinner';
const LazyCarouselContaint = lazy(() => import('./../carouselContaint/CarouselContaint'));
const LazyCategoryContent = lazy(() => import('./../categoryContent/CategoryContent'));
const LazyGridProduct = lazy(() => import('./../gridProduct/GridProduct'));


function BodyContent(
  {listElementBanner,listCategory,staticPathImage,
   pathSite,statichrefProduct,extension,
   childrenBannerCarrousel,childrenProductCarrousel,
   lsProductGrid,lsProductBanner}:
  {listElementBanner:Array<string>,listCategory:Array<Category>
    ,staticPathImage:string,pathSite:string,
    statichrefProduct:string,
    extension:string,
    childrenBannerCarrousel:(elements: any) => React.ReactNode,
    childrenProductCarrousel:(elements: any) => React.ReactNode,
    lsProductGrid:Array<Product>,
    lsProductBanner:Array<Product>}
) {

  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  )

  return ( <>
   <Suspense fallback={<LoadingSpinner/>}>
    <div className="flex 
        flex-col
        place-items-center
        sm:max-2xl:mx-7 
        2xl:mx-7
        gap-4">
        <LazyCarouselContaint listElement={listElementBanner}
                    showArrow={false}
                    plugins={[plugin.current]}
                    classCarouselItemName='place-items-center object-fill'
                    childrenItem={childrenBannerCarrousel || spawn}
                    />
        <h5 className="place-self-center">Recomendados para tí 🥰</h5>
        <LazyCarouselContaint listElement={lsProductBanner}
                          classMainname='w-full'
                          classCarouselItemName='basis
                                     -mx-3
                                     gap-5
                                     sm:max-2xl:mx-0
                                     2xl:mx-0  
                                     sm:basis-1/2 
                                     md:basis-1/3 
                                     lg:basis-1/4
                                     xl:basis-1/4
                                     2xl:basis-1/4'
                          childrenItem={childrenProductCarrousel || spawn}
                          />
        <h5 className="place-self-center">Categorias</h5>
        <LazyCategoryContent listCategory={listCategory} 
                  staticPathImage={staticPathImage} pathSite={`${pathSite}`}
                  extension={extension}/>
        <h5 className="place-self-center">Productos</h5>          
        <LazyGridProduct listproduct={lsProductGrid}
              staticPathSite={pathSite}
              staticPathImage={staticPathImage}
              statichrefProduct={statichrefProduct}
              extension = {extension}
                          />
    </div>
    </Suspense>
    </>);
}
export default BodyContent;