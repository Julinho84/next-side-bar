import Product from '@/domain/Product';
import React, { Suspense, lazy } from 'react';
import LoadingSpinner from '@/components/spinner/LoadingSpinner';
const LazyCardProductDetails = lazy(() => import('./../cardProductDetails/CardProductDetails'));
const LazyCarouselContainProduct = lazy(() => import('./../carouselContaint/CarouselContainProduct'));

export default function BodyProduct(
  {product,productBanner,productBannerNano
   }:
  {product:Product,
    productBanner:(elements: string) => React.ReactNode,
    productBannerNano:(elements: string) => React.ReactNode
   }
) {


  return ( <>
   <Suspense fallback={<LoadingSpinner/>}>
                      <LazyCarouselContainProduct classMainname={'flex flex-col sm:max-2xl:basis-1/2 2xl:basis-1/2 gap-4'} 
                                        classCarouselContentName='place-items-center 
                                                                  sm:max-2xl:place-items-start 
                                                                  2xl:place-items-start'
                                        listElement={product.pathimages}
                                        product={product}
                                        childrenItem={productBanner}
                                        childrenItemNano={productBannerNano}
                                        showArrow={false}
                                        showCustomPadding={true} />
                      {/* <ShareButton text={init.product.name} /> */}
                      <LazyCardProductDetails className='place-items-start 
                          sm:max-2xl:basis-1/2 
                          2xl:basis-1/2 
                          sm:max-2xl:place-items-end 
                          2xl:place-items-start 
                          xs:w-full' product={product} />
    </Suspense>
    </>);
}
