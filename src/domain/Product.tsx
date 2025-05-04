export default interface Product {
    name: string;
    price: number;
    details:string;
    priceOffert: number;
    pathimages: Array<string>;
    percentageDesc: number;
    money: string;
    description?: string;
    nameShort: string;
    sizes?: Array<string>;
    colors?: Array<string>;
    hrefUrl?:string;
    subtotal?:number;
    urlImage?: string;
    category?: string;
    quantity?: number;
    selectAddional?:any;
    composeName:string | undefined;
  }

    export const initProduct = {
      name: '',
      nameShort:'',
      description:'',
      price:0,
      details:'',
      priceOffert:0,
      pathimages: [],
      money: '',
      percentageDesc:0,
      quantity:0,
      category:'',
      colors:[],
      sizes:[],
      composeName: undefined
    } as Product;