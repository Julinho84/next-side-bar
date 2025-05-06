import Category from "@/domain/Category";
import ContactData from "@/domain/ContactData";
import Product from "@/domain/Product";
import { ReactElement, ReactNode } from "react";

export const formatCurrency = (
  {value,symbol='PER', fix = 0}:
  {value:number,symbol?:string,fix?:number}
) => {
    const currency: number = symbol =='PER' ? Number(value.toFixed(fix)) : value;
    const regExp = /\B(?=(\d{3})+(?!\d))/g;
    const amount = String(currency).replace(regExp, '.');
    return value ? (value < 0 ? `-${mapCountry.get(symbol)} ${amount.slice(1)}` : `${mapCountry.get(symbol)}${amount}`) : 0;
  };

  const mapCountry = new Map<string,string>([
    ['PER', 'S/.'],
    ['CHL', '$'],
    // Add more currency symbols as needed
  ]);

  export const spawn = (prop:any):React.ReactNode => <></>;

  export const loadProduct = async (nameFile:string): Promise<Array<Product> | undefined>  => {
    try {
        const absolutePath:any = await import(`${process.env.NEXT_PATH_FILES}/${nameFile}`);
        return  absolutePath.default.map((element:any) =>{
          return  {
            name: element.name || '',
            nameShort: element.nameShort || '',
            category: element.category || '',
            hrefUrl: element.hrefUrl || '',
            percentageDesc: element.percentageDesc || 0,
            price: element.price || 0,
            priceOffert: element.priceOffert || 0,
            urlImage: element.urlImage || '',
            pathimages: element.pathimages || [],
            sizes: element.sizes || [],
            colors: element.colors || [],
            quantity: element.quantity || 0,
            money: element.money || '',
            details: element.details || '',
            subtotal: element.subtotal || 0,
            metadata: element.metadata || {},
          } }) as Array<Product>;
    } catch (error) {
      console.error('Error reading file:', error);
    }
  };

  export interface GalleryItem {
    src: string
    width: number
    height: number
    alt?: string
    caption?: string
  }

  export function itemsGalery<T> ({listElement,staticPathSite,staticPathImages,isSmaller}
                                 :{listElement:Array<T>, staticPathSite:string,
                                   staticPathImages:string,isSmaller:boolean}
  ): Array<GalleryItem> {  
    return listElement.map((element:T) =>{
      return  {
        src: `${staticPathSite}${staticPathImages}${element}`, 
        width: isSmaller ? 600: 800,
        height: isSmaller ? 800: 1000 
      } }) as Array<GalleryItem>;
  };

  export const loadCategory = async (nameFile:string): Promise<Array<Category> | undefined>  => {
    try {
        const absolutePath:any = await import(`${process.env.NEXT_PATH_FILES}/${nameFile}`);
        return  absolutePath.default.map((element:Category) =>{
          return  {
            hrefUrl: element.hrefUrl, 
            imageUrl: element.imageUrl,
            name: element.name, 
            alt: element.alt
          } }) as Array<Category>;
    } catch (error) {
      console.error('Error reading file:', error);
    }
  };

  export const contactData = async (nameFile:string): Promise<ContactData | undefined>  => {
    try {
        const absolutePath:any = await import(`${process.env.NEXT_PATH_FILES}/${nameFile}`);
        const element = absolutePath.default;
        return  {
            identificacion: element.identificacion,
            owner: element.owner, 
            shopping: element.shopping,
            detailsAdd: element.detailsAdd || [], 
            announcement: element.announcement || [],
            phone: element.phone || '',
            email: element.email || '',
            metadata: element.metadata || {},
            aboutUs: element.aboutUs || {}
          }  as ContactData;
    } catch (error) {
      console.error('Error reading file:', error);
    }
  };

  export const rangeOfNumbers = (a:number,b:number) => [...Array(b-a)].map((_,i) => i+a+1)


   export const mapComponentNames = new Map<string,string>([
    ['rojo','red'],
    ['azul','blue'],
    ['amarillo','yellow'],
    ['verde','green'],
    ['negro','dark'],
    ['blanco','white'],
   ]);

  export const mapComponentCountries = new Map<string,ReactElement>([
    ['51', <><div className="r-icon flex align-middle justify-center">
      <svg data-v-f43f2976="" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img" className="icon" width="22px" height="22px" viewBox="0 0 512 512"><mask id="iconifyVue659"><circle cx="256" cy="256" r="256" fill="#fff"></circle></mask><g mask="url(#iconifyVue659)"><path fill="#d80027" d="M0 0h167l86 41.2L345 0h167v512H345l-87.9-41.4L167 512H0z"></path><path fill="#eee" d="M167 0h178v512H167z"></path></g></svg>
    </div> PERU (+51)</>],
    ['56', <>
      <div className="r-icon flex align-middle justify-center">
        <svg data-v-f43f2976="" xmlns="http://www.w3.org/2000/svg"  aria-hidden="true" role="img" className="icon" width="22px" height="22px" viewBox="0 0 512 512"><mask id="iconifyVue530"><circle cx="256" cy="256" r="256" fill="#fff"></circle></mask><g mask="url(#iconifyVue530)"><path fill="#d80027" d="m0 256l254.5-51.3L512 256v256H0z"></path><path fill="#0052b4" d="M0 0h256l52.7 132.8L256 256H0z"></path><path fill="#eee" d="M256 0h256v256H256zM152.4 89l16.6 51h53.6l-43.4 31.6l16.6 51l-43.4-31.5l-43.4 31.5l16.6-51L82.2 140h53.6z"></path></g></svg>
      </div> CHILE (+56)
    </>],
    ['58', <>  <div className="r-icon flex align-middle justify-center">
      <svg data-v-f43f2976="" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img" className="icon" width="22px" height="22px" viewBox="0 0 512 512"><mask id="iconifyVue721"><circle cx="256" cy="256" r="256" fill="#fff"></circle></mask><g mask="url(#iconifyVue721)"><path fill="#0052b4" d="m0 144.7l255.3-36.5L512 144.7v222.6L250.5 407L0 367.3z"></path><path fill="#ffda44" d="M0 0h512v144.7H0z"></path><path fill="#d80027" d="M0 367.3h512V512H0z"></path><path fill="#eee" d="M443.4 306.4L429.8 317l6 16.1l-14.3-9.6l-13.5 10.7l4.7-16.5l-14.2-9.6l17.1-.6l4.7-16.5l6 16.1zm-34.7-60l-9 14.5l11 13.2L394 270l-9 14.6l-1.3-17l-16.6-4.3l15.9-6.4l-1.2-17l11 13zm-53-44.5l-3.6 16.8l14.9 8.4l-17 1.8l-3.6 16.8l-7-15.7l-17 1.8l12.7-11.5l-7-15.6l14.8 8.6zm-65-23.7l2.3 17l17 3l-15.5 7.5l2.4 17l-12-12.4l-15.4 7.6l8-15.2l-11.8-12.3l16.9 3zm-69.3 0l8 15.1l17-3l-12 12.4l8 15.2l-15.4-7.6l-11.9 12.4l2.4-17l-15.4-7.5l16.9-3zm-65 23.7l12.7 11.5l14.8-8.6l-7 15.7l12.8 11.4l-17-1.8l-7 15.7l-3.7-16.7l-17-1.8l14.8-8.5zm-53.1 44.5l15.9 6.4l11-13l-1.2 17l16 6.4l-16.7 4.2l-1.2 17L118 270l-16.7 4.2l11-13.2zm-34.7 60l17.2.5l5.9-16l4.7 16.4l17.1.6l-14.2 9.6l4.7 16.6l-13.5-10.6l-14.2 9.6l5.9-16z"></path></g></svg>
    </div> VENEZUELA (+58)
        </>],
    ['57', <><div className="r-icon flex align-middle justify-center">
      <svg data-v-f43f2976="" xmlns="http://www.w3.org/2000/svg"  aria-hidden="true" role="img" className="icon" width="22px" height="22px" viewBox="0 0 512 512"><mask id="iconifyVue733"><circle cx="256" cy="256" r="256" fill="#fff"></circle></mask><g mask="url(#iconifyVue733)"><path fill="#d80027" d="m0 384l255.8-29.7L512 384v128H0z"></path><path fill="#0052b4" d="m0 256l259.5-31L512 256v128H0z"></path><path fill="#ffda44" d="M0 0h512v256H0z"></path></g></svg>
    </div> COLOMBIA (+57)
            </>],
    // Add more currency symbols as needed
  ]);