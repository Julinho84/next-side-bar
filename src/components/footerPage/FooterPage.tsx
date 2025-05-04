import { useScreenWidth } from "@/context/ScreenWidthContext";
import FooterPageSmall from "@/components/footerPage/FooterPageSmall";
import FooterPageDesktop from "@/components/footerPage/FooterPageDesktop";

export default function FooterPage(
    {extension}:
    {extension:string}) {
    
    const screenWidth = useScreenWidth();
    const isSmaller:boolean = screenWidth < 640 ? true : false;
    
    return (<>
              { isSmaller? 
                  <FooterPageSmall  extension={extension} />:
                  <FooterPageDesktop extension={extension} />
              }
          </>);


    }