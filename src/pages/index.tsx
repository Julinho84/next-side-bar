import Head from 'next/head';
import BodyContent from "@/components/bodyContent/BodyContent";
import { GetStaticProps, InferGetStaticPropsType } from "next";
import { loadCategory, loadProduct,contactData } from '@/utils';
import Category from '@/domain/Category';
import ContactData from '@/domain/ContactData';
import Product from '@/domain/Product';
import Image from 'next/image';
import CardProduct from '@/components/cardProduct/CardProduct';
import { Card, CardContent } from "@/components/ui/card"

const staticPathImages:string = process.env.NEXT_PUBLIC_PATH_IMAGES ?? '';
const statichrefProduct:string = process.env.NEXT_PUBLIC_PATH_PRODUCTO ?? '';
const staticPathSite = process.env.NEXT_PUBLIC_PATH_SITE ?? '';
const extension = `${process.env.IS_PROD?.toLowerCase() === 'true'? '.html': ''}`;
const childrenGridProductLen:number = Number(process.env.NEXT_LEN_GRID_PROD || 0);
const childrenBannerProductLen:number = Number(process.env.NEXT_LEN_BANNER_PROD || 0);


interface InitProps {
  metadata: any;
  categoryElements: Array<Category>;
  bannerElements: Array<string>;
  lsProductGrid:Array<Product>;
  lsProductBanner:Array<Product>;
}

//object-fill md:object-cover
const carrouselBanner = (urlImages:string):React.ReactNode =>  
  (
      <Image src={`${staticPathSite}${staticPathImages}${urlImages}`} 
              className="rounded-md  min-h-[28vh] min-w-[5vh] sm:max-2xl:object-contain 2xl:object-contain" alt="" 
              width={800} height={500}/>
            );


 const carrouselProduct = (producto:Product):React.ReactNode =>  (
          <Card className="mx-7 sm:max-2xl:mx-1 2xl:mx-1 ">
            <CardContent>
              <CardProduct extension={extension}
                            product={producto} staticHrefProduct={statichrefProduct}
                            staticPathSite={staticPathSite}
                            staticPathImages={staticPathImages}
                          />
            </CardContent>
          </Card>
        );

export const getStaticProps: GetStaticProps<{listInit: InitProps  }> = async (context) => {
  const elements:Array<Category> = await loadCategory('category') || [];
  const lsProduct:Array<Product> = await loadProduct('product') || [];

  const contact:ContactData | undefined =await contactData('contactData');
  if (contact) {
    const listInit: InitProps = 
      { metadata: contact.metadata || { title:'', description:''} ,
        categoryElements: elements,
        bannerElements: contact.announcement || [],
        lsProductGrid: lsProduct.toSpliced(childrenGridProductLen),
        lsProductBanner: lsProduct.toSpliced(childrenBannerProductLen),
      };
      return { props: { listInit } };
  }
  return { 
            props: { listInit: { metadata: {} ,
                      categoryElements: elements,
                       bannerElements:  [],
                       lsProductGrid:[],
                       lsProductBanner:[]} } 
        };
};

export default function Home({ listInit } : InferGetStaticPropsType<typeof getStaticProps>) {
  
  return (
    <>
      <Head>
          <title>{listInit.metadata.title}</title>
          <meta name="description" content={listInit.metadata.description} />
          <meta name="og:image" content={`${staticPathSite}${staticPathImages}${listInit.metadata.icon}`} />
          <meta property="og:image:width" content="40" />
          <meta property="og:image:height" content="40" />
          <meta property="og:image:type" content="image/webp"/>
          <meta name="og:title" content={listInit.metadata.title} />
          <meta name="og:description" content={listInit.metadata.description} />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
            <BodyContent listElementBanner={listInit.bannerElements} 
                          listCategory={listInit.categoryElements}
                          staticPathImage={`${staticPathImages}`}
                          pathSite={`${staticPathSite}`}
                          statichrefProduct={statichrefProduct}
                          extension={extension}
                          childrenBannerCarrousel={carrouselBanner}
                          childrenProductCarrousel={carrouselProduct}
                          lsProductGrid={listInit.lsProductGrid}
                          lsProductBanner={listInit.lsProductBanner} />
    </>
  );
}
