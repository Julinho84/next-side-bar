import Image from 'next/image';
import { useRouter } from 'next/router'
import { useAppDispatch,useAppSelector } from '@/store';
import { CartActionsSaga } from '@/store/sagas/cart';
import Product from '@/domain/Product';
import { formatCurrency } from '@/utils';
import { Button } from '../ui/button';
import { Label } from '../ui/label';


  export default function CardProduct({
    product ,staticHrefProduct,staticPathSite
    ,staticPathImages,buttonColorSell
    , extension
  }:{ product: Product
    , staticHrefProduct: string
    , staticPathSite: string
    , staticPathImages: string
    , buttonColorSell?:string
    , extension: string
   }
  ) {
        const dispatch = useAppDispatch();
        // const {items} = useAppSelector(
        //          (store) => store.CartReducer,
        // );
        const router = useRouter();

        const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
          e.preventDefault()
          router.push(`${staticHrefProduct}${product.hrefUrl}${extension}`)
        }

        const addItem = (item:Product) => (e: React.MouseEvent<HTMLButtonElement>) => {
          e.preventDefault();
          item.composeName = item.nameShort;
          dispatch(CartActionsSaga.addBuy(item));
        };

        
    return ( <div className="flex flex-col items-center gap-3">
                                        <a href={`${staticHrefProduct}${product.hrefUrl}${extension}`} onClick={handleClick} >
                                          <Image src={`${staticPathSite}${staticPathImages}${product.urlImage}`} 
                                          className="object-contain md:object-cover rounded-md" alt="..." width={200} height={200}/>
                                        </a>
                                        <h6>{product.name}</h6>
                                        <Button variant={"destructive"}
                                                className="rounded-md"
                                                onClick={addItem(product)}>
                                                <i className='bi bi-bag-check' />
                                                <span>Añadir</span>
                                        </Button>
                                        <div className="flex flex-col sm:max-2xl:flex-row 2xl:flex-row items-center gap-2">
                                          <Label className="text-primary">{`${formatCurrency({value:product.priceOffert,symbol:product.money,fix:2})}`}</Label>
                                          <Label className="text-primary line-through opacity-50">{`${formatCurrency({value:product.price,symbol:product.money,fix:2})}`}</Label>
                                        </div>
                                        <Label className="text-destructive font-bold">{`(${product.percentageDesc}% off)`}</Label>
              </div>
);
  }