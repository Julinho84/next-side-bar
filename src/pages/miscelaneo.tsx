import Head from 'next/head';
import { GetStaticProps, InferGetStaticPropsType } from "next";
import FooterPage from '@/components/footerPage/FooterPageSmall';
import GridProductPages  from '@/components/gridProductPage/GridProductPage';
import { loadCategory, loadProduct } from '@/utils';
import Category from '@/domain/Category';
import Product, { initProduct } from '@/domain/Product';

interface MetaDataProduct {
    title: string,
    description: string,
  }
  
  

interface ProductoMiscelaneo {  
    listprodSumary: Array<Product>;
    metadata: MetaDataProduct;
}


export const getStaticProps: GetStaticProps<{init: ProductoMiscelaneo  }> = async (context) => {
  const elements:Array<Product> = await loadProduct('product') || [];
  const init: ProductoMiscelaneo = {
      listprodSumary: elements,
      metadata: { title: '', description: '' }
    };
    return { props: { init } };
  

};

export default function Miscelaneo({ init } : InferGetStaticPropsType<typeof getStaticProps>) {
    const staticPathImage = process.env.NEXT_PUBLIC_PATH_IMAGES ?? '';
    const staticPathSite = process.env.NEXT_PUBLIC_PATH_SITE ?? '';
    const statichrefProduct = process.env.NEXT_PUBLIC_PATH_PRODUCTO ?? '';
    const extension = `${process.env.IS_PROD?.toLowerCase() === 'true'? '.html': ''}`;
    
    return (
       <>
           <Head>
             <title>{init.metadata.title}</title>
             <meta name="viewport" content="minimum-scale=1, initial-scale=1, width=device-width" />
             <meta property="og:title" content={init.metadata.title} key="title" />
             <meta property="og:description" content={init.metadata.description} key="description" />
           </Head>
                  <GridProductPages listproduct={init.listprodSumary}
                  staticPathSite={staticPathSite}
                  staticPathImage={staticPathImage}
                  statichrefProduct={statichrefProduct}
                  extension = {extension}
                  />
         </>
     );
   }