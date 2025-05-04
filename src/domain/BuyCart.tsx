import Product from "./Product";

export default interface BuyCart {
    items:Array<Product>,
    total:number 
}

export const initStateBuyCart:BuyCart = {
    items :[],
    total:0,
  };
