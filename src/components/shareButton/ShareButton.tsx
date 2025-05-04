import React, { useEffect, useState } from "react";
import {
  FaWhatsapp,
  FaRegClipboard,
  FaClipboardCheck,
} from "react-icons/fa";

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
        <button className='position-absolute p-2 translate-middle btn btn-secondary rounded-circle hover:bg-green-600 transition duration-200'
            onClick={handleWhatsAppShare} style={{top:'20vw',left:'80vw'}}>
                        <i className="bi bi-share" style={{color:'white'}}></i>
        </button>
  );
};

export default ShareButton;