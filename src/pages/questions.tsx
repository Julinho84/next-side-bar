import Head from 'next/head';
import { GetStaticProps, InferGetStaticPropsType } from "next";
import ContactData from '@/domain/ContactData';
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineMailLock } from "react-icons/md";
import { contactData } from '@/utils';
import { ArrowDown,ArrowRight } from "lucide-react"
 
import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';

interface InitProps {
  metadata: any;
  data: ContactData;
}

export const getStaticProps: GetStaticProps<{listInit: InitProps  }> = async (context) => {
  const idCliente = process.env.NEXT_PUBLIC_CLIENT_ID;
  console.log('Build time log - Client ID:Questions', idCliente);
  const contact:ContactData | undefined =await contactData('contactData');
    if (contact) { 
      const listInit: InitProps = 
        { metadata: contact.metadata || {} ,
          data: contact
        }
      ;
      return { props: { listInit } };
    }
  return { 
      props: { listInit: { metadata: { } ,
                          data: { identificacion: '', 
                            owner: '', 
                            email: '', 
                            shopping: '', 
                            name: '', 
                            phone: '', 
                            detailsAdd: [],
                            announcement:[]
                           } } } 
          };
};

export default function Questions({ listInit } : InferGetStaticPropsType<typeof getStaticProps>) {
  const [isOpen, setIsOpen] = useState<Array<boolean>>([]);

 return (
    <>
      <Head>
          <title>{listInit.metadata.title}</title>
          <meta name="description" content={listInit.metadata.description} />
          <meta name="og:image" content={listInit.metadata.icon} />
          <meta property="og:image:width" content="40" />
          <meta property="og:image:height" content="40" />
          <meta property="og:image:type" content="image/webp"/>
          <meta name="og:title" content={listInit.metadata.title} />
          <meta name="og:description" content={listInit.metadata.description} />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
        <div className="flex flex-col gap-4 min-w-full min-h-full isolate mt-2 sm:max-2xl:mt-5 2xl:mt-5">
          <h1 className={'place-self-center mb-8'}> Preguntas Frecuentes</h1>
         { listInit.data.questions && listInit.data.questions.length > 0 &&
          (listInit.data.questions as { question: string; answer: string }[])
                      .map((item, index) => (   
                          <Card key={index} className="mx-auto place-items-start min-w-full">
                            <CardContent>
                          <Collapsible
                            open={isOpen[index]}
                            onOpenChange={(open) => {
                              const updatedIsOpen = [...isOpen];
                              updatedIsOpen[index] = open;
                              setIsOpen(updatedIsOpen);
                            }}
                            className="space-y-2"
                            >
                              <CollapsibleTrigger asChild>
                            <div className="flex items-center justify-between space-x-4 px-4">
                              <p className={`text-lg 
                                  sm:text-lg 
                                  lg:text-xl
                                  xl:text-2xl
                                  2xl:text-2xl
                                  font-bold
                                  hover:cursor-pointer`}>
                              {item.question}
                              </p>
                              <Button variant="ghost" size="sm">
                                {isOpen[index] ? <ArrowDown className="h-4 w-4" />:
                                <ArrowRight className="h-4 w-4" />}
                              </Button>
                            </div>
                              </CollapsibleTrigger>
                            <CollapsibleContent className="space-y-2 transition-all duration-1000 ease-in-out">
                              <p>{item.answer}</p>
                            </CollapsibleContent>
                            </Collapsible>
                            </CardContent>
                          </Card> ))
        }
        </div>
    </>
  );
}
