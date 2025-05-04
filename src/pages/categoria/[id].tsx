import Head from 'next/head';
import { GetStaticProps, InferGetStaticPropsType } from "next";
import GridProductPages  from '@/components/gridProductPage/GridProductPage';
import { loadCategory, loadProduct } from '@/utils';
import Category from '@/domain/Category';
import Product, { initProduct } from '@/domain/Product';

interface MetaDataProduct {
    title: string,
    description: string,
  }
  

export async function getStaticPaths() {
  console.log('Build static Path - Categoria');
  const elements:Array<Category> = await loadCategory('category') || [];
    if( elements) {
      const categorias:Array<any> = elements.map((item:Category) =>{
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
    metadata: MetaDataProduct;
}


export const getStaticProps: GetStaticProps<{init: ProdCategory  }> = async (context) => {
  const nameCategory: string = Array.isArray(context.params?.id) ? context.params.id[0] : context.params?.id ?? '';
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
      metadata: {
        title: category.charAt(0).toUpperCase() + category.slice(1),
        description: `Esta es la categoria para ${category}`
      },
      listprodSumary: groupedByCategory[category]
    }));
    const init: ProdCategory = listCategory.filter((value)=> value.category === nameCategory).at(0) ?? {
      category: '',
      listprodSumary: [initProduct],
      metadata: { title: '', description: '' }
    };
    return { props: { init } };
  } catch (err) {
    const init: ProdCategory = {
      category: '',
      listprodSumary: [initProduct],
      metadata: { title: '', description: '' }
    };
  
    return { props: { init } };
  }


};

export default function Categoria({ init } : InferGetStaticPropsType<typeof getStaticProps>) {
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