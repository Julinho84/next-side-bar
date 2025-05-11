import Product from '@/domain/Product';
import React, { Suspense, lazy } from 'react';
import LoadingSpinner from '@/components/spinner/LoadingSpinner';
const LazyGridProductPages = lazy(() => import('../gridProductPage/GridProductPage'));

export default function BodyCategoryMisc(
  {listprodSumary,staticPathSite,
   staticPathImage,statichrefProduct,extension
   }:
  {listprodSumary:Array<Product>,
    staticPathSite:string,
    staticPathImage:string,
    statichrefProduct:string,
    extension:string
   }
) {

  return ( <>
   <Suspense fallback={<LoadingSpinner/>}>
                   <LazyGridProductPages listproduct={listprodSumary}
                   staticPathSite={staticPathSite}
                   staticPathImage={staticPathImage}
                   statichrefProduct={statichrefProduct}
                   extension = {extension}
                   />
    </Suspense>
    </>);
}
