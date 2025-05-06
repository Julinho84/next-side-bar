import Head from 'next/head';
import { GetStaticProps, InferGetStaticPropsType } from "next";
import GridProductPages  from '@/components/gridProductPage/GridProductPage';
import { contactData, loadProduct } from '@/utils';
import Product from '@/domain/Product';
import ContactData from '@/domain/ContactData';


interface ProductoMiscelaneo {  
    listprodSumary: Array<Product>;
    metadata: Record<string, string>;
}


export const getStaticProps: GetStaticProps<{init: ProductoMiscelaneo  }> = async (context) => {
  const elements:Array<Product> = await loadProduct('product') || [];
  const contact:ContactData | undefined =await contactData('contactData');
  const init: ProductoMiscelaneo = {
      listprodSumary: elements,
      metadata: contact?.metadata || {},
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
             <meta name="description" content={init.metadata.description} />
            <meta name="og:image" content={init.metadata.icon} />
            <meta property="og:image:width" content="40" />
            <meta property="og:image:height" content="40" />
            <meta property="og:image:type" content="image/webp"/>
            <meta name="og:title" content={init.metadata.title} />
            <meta name="og:description" content={init.metadata.description} />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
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