import Head from 'next/head';
import { GetStaticProps, InferGetStaticPropsType } from "next";
import { loadCategory, loadProduct } from '@/utils';
import Category from '@/domain/Category';
import Product, { initProduct } from '@/domain/Product';
import BodyCategoryMisc from '@/components/body/BodyCategoryMisc';

export async function getStaticPaths() {
  console.log('Build static Path - Categoria');
  const elements:Array<Category> = await loadCategory('category') || [];
    if( elements) {
      const categorias:Array<{params:{id: string}}> = elements.map((item:Category) =>{
          return {
                params: {id: item.hrefUrl}          
          }
      });

      return {
        paths: categorias
        , fallback: false 
      }
    }
    return {
      paths: []
      , fallback: false 
    }
  }
   


interface ProdCategory {  
    category: string;
    listprodSumary: Array<Product>;
    metadata: Record<string, string>;
}


export const getStaticProps: GetStaticProps<{init: ProdCategory  }> = async (context) => {
  const nameCategory: string = Array.isArray(context.params?.id) ? context.params.id[0] : context.params?.id ?? '';
  const categories:Array<Category> = await loadCategory('category') || [];
  const categorya : Category = categories.filter((value:Category) => value.hrefUrl == nameCategory )[0];
  const icon:string = categorya.metadata?.icon || '';
  
  const elements:Array<Product> = await loadProduct('product') || [];
  try {
    const groupedByCategory:{ [key: string]: Array<Product> } = elements.reduce((acc: { [key: string]: Array<Product> }, obj: Product) => {
      if (!acc[obj.category!]) {
        acc[obj.category!] = [];
      }
      acc[obj.category!].push(obj);
      return acc;
    }, {});

    const listCategory: Array<ProdCategory> = Object.keys(groupedByCategory).map((category) => ({
      category: category,
      metadata: categorya.metadata || {},
      listprodSumary: groupedByCategory[category]
    }));
    
    const init: ProdCategory = listCategory.filter((value)=> value.category === nameCategory).at(0) ?? {
      category: '',
      listprodSumary: [initProduct],
      metadata: {  }
    };

    return { props: { init } };

  } catch (err) {
    const init: ProdCategory = {
      category: '',
      listprodSumary: [initProduct],
      metadata: { }
    };
  
    return { props: { init } };
  }


};

export default function Categoria({ init } : InferGetStaticPropsType<typeof getStaticProps>) {
    const staticPathImages = process.env.NEXT_PUBLIC_PATH_IMAGES ?? '';
    const staticPathSite = process.env.NEXT_PUBLIC_PATH_SITE ?? '';
    const statichrefProduct = process.env.NEXT_PUBLIC_PATH_PRODUCTO ?? '';
    const extension = `${process.env.IS_PROD?.toLowerCase() === 'true'? '.html': ''}`;
    
    return (
       <>
           <Head>
             <title>{init.metadata.title}</title>
             <meta name="description" content={init.metadata.description} key="description" />
             <meta name="viewport" content="minimum-scale=1, initial-scale=1, width=device-width" />
             <meta name="keywords" content={init.metadata.keywords || ''} />
             <meta property="og:title" content={init.metadata.title} key="og:title" />
             <meta property="og:description" content={init.metadata.description} key="og:description" />
             <meta property="og:image" content={init.metadata.icon ? `${staticPathSite}${staticPathImages}${init.metadata.icon}` : ''} />
             <meta property="og:image:width" content="40" />
             <meta property="og:image:height" content="40" />
           </Head>
                  <BodyCategoryMisc listprodSumary={init.listprodSumary}
                  staticPathSite={staticPathSite}
                  staticPathImage={staticPathImages}
                  statichrefProduct={statichrefProduct}
                  extension={extension}
                  />
         </>
     );
   }