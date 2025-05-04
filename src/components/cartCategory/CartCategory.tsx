import Image from 'next/image';
import { useRouter } from 'next/router'
import Category from '@/domain/Category';


  function CartCategory({
    categoria,staticPathImage,pathSite, extension
  }:{ categoria: Category, staticPathImage: string
    , pathSite: string,extension:string }
  ) {
    const staticPathCategory = process.env.NEXT_PUBLIC_PATH_CATEGORY;
    const router = useRouter();
    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault()
      router.push(`${staticPathCategory}${categoria.hrefUrl}${extension}`)
    }
    return ( 
      <>
                <div className="flex flex-col justify-center items-center gap-3">
                      <a href={`${staticPathCategory}${categoria.hrefUrl}${extension}`} onClick={handleClick} >
                        <Image src={`${pathSite}${staticPathImage}${categoria.imageUrl}`} className="img-fluid" alt={categoria.alt} width={200} height={200}/>
                      </a>
                       <h6>{categoria.name}</h6>
                </div>
        </>);
  }
  export default CartCategory;