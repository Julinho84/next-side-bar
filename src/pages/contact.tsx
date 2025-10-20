import Head from 'next/head';
import { GetStaticProps, InferGetStaticPropsType } from "next";
import ContactData from '@/domain/ContactData';
import { PhoneCall,Mail } from "lucide-react"
import { contactData } from '@/utils';
import { Button } from '@/components/ui/button';
import { useScreenWidth } from "@/context/ScreenWidthContext";

interface MetaDataIndex {
  title: string,
  description: string,
}


interface InitProps {
  metadata: MetaDataIndex;
  data: ContactData;
}

export const getStaticProps: GetStaticProps<{listInit: InitProps  }> = async (context) => {
  const idCliente = process.env.NEXT_PUBLIC_CLIENT_ID;
  console.log('Build time log - Client ID:About', idCliente);
  const contact:ContactData | undefined =await contactData('contactData');
    if (contact) { 
      const listInit: InitProps = 
        { metadata: contact.metadata || { title:'', description:''} ,
          data: contact
        }
      ;
      return { props: { listInit } };
    }
  return { 
      props: { listInit: { metadata: { title:'', description:''} ,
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

export default function Contact({ listInit } : InferGetStaticPropsType<typeof getStaticProps>) {
  const { screenWidth } = useScreenWidth();
  const isSmaller:boolean = screenWidth < 640 ? true : false;

 return (
    <>
      <Head>
          <title>{listInit.metadata.title}</title>
          <meta name="description" content={listInit.metadata.description} />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
        <div className="flex flex-col min-w-full isolate px-6 mt-5 sm:max-2xl:mt-20 2xl:mt-20 w-full">
          <div className="mx-auto max-w-2xl place-items-center">
            <h2 className="text-4xl font-semibold tracking-tight text-balance text-background-900 sm:text-5xl mb-3">Contacto</h2>
            <p className="flex text-lg/8 mt-2 text-background-500 item-center place-items-center gap-2">{`${listInit.data.owner}`}</p>
            <p className="flex mt-2 text-lg/8 text-background-500 item-center place-items-center gap-2"><Mail /> {`${listInit.data.email}`}</p>
            <p className="flex mt-2 text-lg/8 text-background-500 item-center place-items-center gap-2"><PhoneCall /> {`${listInit.data.phone}`}</p>
          </div>
          <form action="#" method="POST" className="max-w-full mt-10">
            <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-sm/6 font-semibold text-gray-900">Sugerencias</label>
                <div className="mt-2.5">
                  <textarea name="message" id="message" rows={isSmaller? 8 : 8} 
                  className="block w-full rounded-md bg-background px-3.5 py-2 text-base text-foreground-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-ring-400 focus:outline-2 focus:-outline-offset-2 focus:outline-info-600"/>
                </div>
              </div>
            </div>
            <div className="place-self-end mt-10">
              <Button variant="link" type="submit" >Enviame un comentario</Button>
            </div>
          </form>
        </div>
    </>
  );
}
