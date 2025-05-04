import { FormEvent, useCallback, useEffect,useState } from 'react';
import SearchCommand from '../search-command/search-command';
import { loadProduct } from '@/utils';
import Product from '@/domain/Product';
import { useRouter } from 'next/router';
import Image from "next/image";
import { useQuery } from '@tanstack/react-query';

function TopHeader({staticPath}:{staticPath:string}) {
  const statichrefProduct = process.env.NEXT_PUBLIC_PATH_PRODUCTO ?? '';
  const pathLogoWeb = process.env.NEXT_LOGO ?? '';
  const extension = `${process.env.IS_PROD?.toLowerCase() === 'true'? '.html': ''}`;
  const pageIndex = `${process.env.IS_PROD?.toLowerCase() === 'true'? '/index.html': '/#'}`;

  const router = useRouter();
  
  const [valueNew, setValueNew] = useState<string>('');
  
  const { data: lsProduct = [] } = useQuery( { 
    queryKey: ['products']
  , queryFn:()=> loadProduct('product')
  , initialData: undefined});

  const onSelectedMethod = (event: FormEvent, 
    { suggestion, method }:
    { suggestion: Product; method: string }) => {
      if(suggestion.hrefUrl) {
        router.push(`${statichrefProduct}${suggestion.hrefUrl}`);
      }
   }

   const handleClick = (url:string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    router.push(url)
   }

   const handleSearchClick =  (e: React.FormEvent<HTMLElement>) => {
    e.preventDefault();
    router.push(`/miscelaneo${extension}?search=${valueNew}`);
   } 

  const handleSuggestionClick = (suggestion: string) => {
    router.push(`${statichrefProduct}${encodeURIComponent(suggestion).toLowerCase()}`)
  }


 return (
    <>
      <div className="flex-grow">
        <div className="flex mx-auto items-center gap-4">
          {/* Brand Logo */}
          <div className="relative min-w-30 min-h-5">
            <a href={`${pageIndex}`} onClick={handleClick(`${pageIndex}`)} className="block">
              <Image
                src={`${staticPath}${pathLogoWeb}`}
                fill
                alt="Logo"
              />
            </a>
          </div>

          {/* Search Command */}
           <div className="flex-grow">
            <SearchCommand
              placeholder="¿Qué estás buscando?"
              lsProduct={lsProduct}
              onSelected={onSelectedMethod}
              handleSearchClick={handleSearchClick}
              searchQuery={valueNew}
              setSearchQuery={setValueNew}
              handleSuggestionClickRoute={handleSuggestionClick} />
          </div> 
        </div>
      </div>
    </>
  );
}


export default TopHeader;