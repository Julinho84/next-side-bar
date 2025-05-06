export default interface Product {
    name: string;
    price: number;
    details:string;
    priceOffert: number;
    pathimages: Array<string>;
    percentageDesc: number;
    money: string;
    nameShort: string;
    sizes?: Array<string>;
    colors?: Array<string>;
    hrefUrl:string;
    subtotal?:number;
    urlImage: string;
    category: string;
    quantity?: number;
    selectAddional?: Record<string, string>; //only storage size and color selected
    metadata?: Record<string, string>; //optional metadata for additional product information
    composeName:string | undefined; //only concatenate the name of the product with the selected size and color
  }

    export const initProduct = {
      name: '',
      nameShort:'',
      price:0,
      details:'',
      priceOffert:0,
      pathimages: [],
      money: '',
      percentageDesc:0,
      quantity:0,
      category: '',
      colors: [],
      sizes: [],
      hrefUrl: '',
      urlImage: '',
      composeName: undefined
    } as Product;