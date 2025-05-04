export default interface ContactData { 
    identificacion: string, 
    owner: string;
    email: string;
    shopping: string;
    metadata?:any;
    announcement?:Array<string>;
    phone?: string;
    detailsAdd?:Array<DetailsAbout>;
    aboutUs?:any;
}

interface DetailsAbout {
    title?: string;
    description?: string;
    imageUrl?: string;
}