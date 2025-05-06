import { useState } from 'react';
import SearchCommand from '@/components/search-command/search-command';
import { contactData, loadProduct } from '@/utils';
import { useRouter } from 'next/router';
import Image from "next/image";
import { useQuery } from '@tanstack/react-query';

function TopHeader({staticPath}:{staticPath:string}) {
  const statichrefProduct = process.env.NEXT_PUBLIC_PATH_PRODUCTO ?? '';
  const extension = `${process.env.IS_PROD?.toLowerCase() === 'true'? '.html': ''}`;
  const pageIndex = `${process.env.IS_PROD?.toLowerCase() === 'true'? '/index.html': '/#'}`;

  const router = useRouter();
  
  const [valueNew, setValueNew] = useState<string>('');
  
  const { data: lsProduct = [] } = useQuery( { 
    queryKey: ['products']
  , queryFn:()=> loadProduct('product')
  , initialData: undefined});

  const { data: contact } = useQuery({ 
    queryKey: ['contactData']
    , queryFn: () => contactData('contactData') 
    , initialData: undefined});

   const {icon}:{icon:string} =contact?.metadata || {icon: ''};

   const handleClickPageInit = (url:string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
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
            <a href={`#`} onClick={handleClickPageInit(`${pageIndex}`)} className="block">
              { icon !== '' ?
                    <Image
                    src={`${staticPath}${icon}`}
                    fill
                    alt="Logo"
                  />:
                <></>
              }
            </a>
          </div>

          {/* Search Command */}
           <div className="flex-grow">
            <SearchCommand
              placeholder="¿Qué estás buscando?"
              lsProduct={lsProduct}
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