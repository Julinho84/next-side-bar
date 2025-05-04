import Category from '@/domain/Category';
import CategoryContent from '@/components/categoryContent/CategoryContent';
import Product from '@/domain/Product';
import GridProduct from '@/components/gridProduct/GridProduct';
import { spawn } from '@/utils';
import CarouselContaint from '@/components/carouselContaint/CarouselContaint';
import Autoplay from "embla-carousel-autoplay"
import React from 'react';


function BodyContent(
  {listElementBanner,listCategory,staticPathImage,
   pathSite,statichrefProduct,
   settingsCarrousel,settingsProduct,extension,
   childrenBannerCarrousel,childrenProductCarrousel,
   lsProductGrid,lsProductBanner,isSlideContainerProduct}:
  {listElementBanner:Array<string>,listCategory:Array<Category>
    ,staticPathImage:string,pathSite:string,
    statichrefProduct:string,
    settingsProduct?:any,
    settingsCarrousel:any,
    extension:string,
    childrenBannerCarrousel:(elements: any) => React.ReactNode,
    childrenProductCarrousel:(elements: any) => React.ReactNode,
    lsProductGrid:Array<Product>,
    lsProductBanner:Array<Product>,
    isSlideContainerProduct?:boolean}
) {

  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  )

  return ( <>
    <div className="flex 
        flex-col
        place-items-center
        sm:max-2xl:mx-7 
        2xl:mx-7
        gap-4">
        <CarouselContaint listElement={listElementBanner}
                    showArrow={false}
                    plugins={[plugin.current]}
                    classCarouselItemName='place-items-center object-fill'
                    childrenItem={childrenBannerCarrousel || spawn}
                    />
        <h5 className="place-self-center">Recomendados para tí 🥰</h5>
        <CarouselContaint listElement={lsProductBanner}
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
        <CategoryContent listCategory={listCategory} 
                  staticPathImage={staticPathImage} pathSite={`${pathSite}`}
                  extension={extension}/>
        <h5 className="place-self-center">Productos</h5>          
        <GridProduct listproduct={lsProductGrid}
              staticPathSite={pathSite}
              staticPathImage={staticPathImage}
              statichrefProduct={statichrefProduct}
              extension = {extension}
                          />
    </div>
    </>);
}
export default BodyContent;