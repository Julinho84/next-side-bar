import Head from 'next/head';
import { GetStaticProps, InferGetStaticPropsType } from "next";
import ContactData from '@/domain/ContactData';
import { contactData } from '@/utils';
import { useScreenWidth } from "@/context/ScreenWidthContext";
import { ArrowDown,ArrowRight } from "lucide-react"
 
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';

interface InitProps {
  metadata: any;
  aboutUs: any;
}

export const getStaticProps: GetStaticProps<{listInit: InitProps  }> = async (context) => {
  const idCliente = process.env.NEXT_PUBLIC_CLIENT_ID;
  console.log('Build time log - Client ID:Us', idCliente);
  const contact:ContactData | undefined =await contactData('contactData');
    if (contact) { 
      const listInit: InitProps = 
        { metadata: contact.metadata || {} ,
          aboutUs: contact.aboutUs || {} 
        }
      ;
      return { props: { listInit } };
    }
  return { 
      props: { listInit: { metadata: { title:'', description:''} ,
                           aboutUs: { title:'', details:'', imageUrl:''} } }
          };
};

export default function About({ listInit } : InferGetStaticPropsType<typeof getStaticProps>) {
  const staticPathImages = process.env.NEXT_PUBLIC_PATH_IMAGES ?? '';
  const staticPath = process.env.NEXT_PUBLIC_SITE_PATH ?? '';
  const { screenWidth } = useScreenWidth();
  const isSmaller:boolean = screenWidth < 640 ? true : false;
  const [isOpen, setIsOpen] = useState<Array<boolean>>([]);

 return (
    <>
      <Head>
          <title>{listInit.metadata.title}</title>
          <meta name="description" content={listInit.metadata.description} />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
        <div className="flex flex-col gap-4 min-w-full min-h-full mt-2 sm:max-2xl:mt-5 2xl:mt-5">
          <div className="flex flex-col gap-4 max-w-full mx-auto mt-5 mb-5">
            <h1>{listInit.aboutUs.title}</h1>
            <p className='text-justify'>{listInit.aboutUs.details}</p>
          </div>
          <div className="max-w-full mx-auto mt-5 mb-5">
                          <Image
                            src={`${staticPath}${staticPathImages}${listInit.aboutUs.imageUrl}`}
                            width={1000} 
                            height={700}
                            className="object-contain" 
                            alt='Imagen de la empresa'
                          />
          </div>
        
        </div>
    </>
  );
}
