import Head from 'next/head';
import { GetStaticProps, InferGetStaticPropsType } from "next";
import CardProductDetails from '@/components/cardProductDetails/CardProductDetails';
import Product, { initProduct }  from '@/domain/Product';
import { loadProduct, spawn } from '@/utils';
import ShareButton from '@/components/shareButton/ShareButton';
import Image  from 'next/image';
import CarouselContaint from '@/components/carouselContaint/CarouselContaint';

interface MetaDataProduct {
    title: string,
    description: string,
  }
  
const settingsProduct = {
  dots: true,
  arrows: true,
  infinite: true,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: false,
  speed: 1000
};

const staticPathImages = process.env.NEXT_PUBLIC_PATH_IMAGES;
const staticPathSite = process.env.NEXT_PUBLIC_PATH_SITE ?? '';

const productBanner = (urlImages:string):React.ReactNode =>  (<>
  <Image src={`${staticPathSite}${staticPathImages}${urlImages}`} 
              className="w-full max-h-[40vh] sm:max-h-[50vh] md:max-lg:max-h-[60vh] xl:max-2xl:max-h-[70vh] 2xl:max-h-[70vh] rounded-md" alt=""
               width={200} height={50}/>
</>);

const productBannerNano = (urlImages:string):React.ReactNode =>  (<>
  <Image src={`${staticPathSite}${staticPathImages}${urlImages}`} 
              className="hover:opacity-70 object-contain md:object-cover" alt="" width={200} height={50}/>
</>);


export async function getStaticPaths() {
  console.log('Build static Path - Product');
  const elements:Array<Product> = await loadProduct('product') || [];
  const productos:Array<any> = elements.map((item:Product) =>{
            return {
                  params: {id: item.hrefUrl}          
            }
        });
    return {
      paths: productos
      , fallback: false 
    }
  }
   

interface DetailProduct {  
    nameProducto: string
    product: Product;
    metadata: MetaDataProduct;
}


export const getStaticProps: GetStaticProps<{init: DetailProduct  }> = async (context) => {
  const hrefUrlId = context.params?.id;
  const elements:Array<Product> = await loadProduct('product') || [];
  
  const listProduct: Array<DetailProduct> =  elements.filter( (value:Product) => value.hrefUrl == hrefUrlId )
          .map( (item:Product) =>{
            return {
              nameProducto: item.hrefUrl,
              metadata: { title: item.name,
              description: `${item.description}`
              },
              product:item } as DetailProduct
          });
  
    console.log('Build time log - Product', hrefUrlId);

    const init: DetailProduct = listProduct.filter((value)=> value.nameProducto === hrefUrlId).at(0) ?? {
      nameProducto: '',
      product: initProduct,
      metadata: { title: '', description: '' }
    };
    ;
  return { props: { init } };
};

export default function Producto({ init } : InferGetStaticPropsType<typeof getStaticProps>) {
    const extension = `${process.env.IS_PROD?.toLowerCase() === 'true'? '.html': ''}`;

 return (
  <>
      <Head>
        <title>{init.metadata.title ?? ''}</title>
        <meta name="viewport" content="minimum-scale=1, initial-scale=1, width=device-width" />
        <meta property="og:title" content={init.metadata.title} key="title" />
        <meta property="og:description" content={init.metadata.description} key="description" />
      </Head>
        <div className='
          flex flex-col mx-2 my-2
          sm:max-2xl:flex-row
          2xl:flex-row 
          sm:max-2xl:my-3 
          2xl:my-3 
          sm:max-2xl:mx-5 
          2xl:mx-5
          xs:gap-10
          lg:gap-10
          xl:gap-10
          2xl:gap-25'>
              <CarouselContaint classMainname={'flex flex-col sm:max-2xl:basis-1/2 2xl:basis-1/2 gap-4'} 
                                classCarouselContentName='place-items-center 
                                                          sm:max-2xl:place-items-start 
                                                          2xl:place-items-start'
                                // classCarouselItemName='place-items-center'
                                listElement={init.product.pathimages}
                                childrenItem={productBanner}
                                childrenItemNano={productBannerNano}
                                showArrow={false}
                                showCustomPadding={true} />
              {/* <ShareButton text={init.product.name} /> */}
              <CardProductDetails className='place-items-start 
                  sm:max-2xl:basis-1/2 
                  2xl:basis-1/2 
                  sm:max-2xl:place-items-end 
                  2xl:place-items-start 
                  xs:w-full' product={init.product} />
        </div>
    </>
);
}
