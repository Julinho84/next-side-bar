import React, { useEffect, useState } from "react";
import { Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";


const ShareButton = ({ text }:{ text:string}) => {

  const [hostpathName,setHostpathName] = useState<string>('');

 
  useEffect(() => {
      setHostpathName(encodeURIComponent(window.location.href));
         }
   ,[]);

  // Social media share handlers
  const handleWhatsAppShare = () => {
    window.open(`https://wa.me/?text=Producto:%20*${text}*%0a${hostpathName}`, "_blank");
  };


  return (
        <Button variant="link" className='abosolute rounded-circle transition duration-200'
            onClick={handleWhatsAppShare} >
                        <Share2 className="w-6 h-6 text-background" />
        </Button>
  );
};
export default ShareButton;