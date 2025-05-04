import React,{ ReactNode, useEffect, useRef, useState } from "react";
import { ChevronsUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { cn } from "@/lib/utils";


export default function ComboBox(
                {className,mapValues,value,setValue,placeholder,placeholderFinder,notElementsFound}:
                {className?:string,mapValues: Map<string, React.ReactElement>,
                 value:string, setValue: (value:string) => void
                 placeholder:string,
                 placeholderFinder:string,
                 notElementsFound:string
                }) 
{
  const [open, setOpen] = useState(false);
  const comboRef = useRef<HTMLDivElement>(null);

  const handleItemClick = (item: string) => {
    setValue(item);
    setOpen(false);
  };

    const handleClickOutside = (event: MouseEvent) => {
      // valid if the event is not in the div
      if (comboRef.current 
          && !comboRef.current.contains(event.target as Node)) {
          setOpen(false);
      }
    }
  
    // Handle click outside to close suggestions
    useEffect(() => {
      // attach the event out this component
      document.addEventListener("mousedown", handleClickOutside)
      return () => {
        setOpen(false);
        setValue('');
        document.removeEventListener("mousedown", handleClickOutside)
      }
    }, []);


  return (<div className={
                          cn("relative",className)}>
        <Button
          variant="outline"
          onClick={() => {setOpen(true);}}
          className="justify-between"
        >
          {value
            ? value
            : placeholder}
          <ChevronsUpDown className="opacity-50" />
        </Button>
        { 
         <div className={`${open ? 'absolute' : 'hidden'} bg-background z-10 mt-1 min-w-full rounded-md border shadow-lg`}
              ref={comboRef}>
          <Command className="rounded-lg border">
           <CommandInput placeholder={placeholderFinder} />
           <CommandList>
             <CommandEmpty>{notElementsFound}</CommandEmpty>
               { Array.from(mapValues)
                .map(([value, label]: [string, ReactNode], index: number) => (
                 <CommandItem
                   key={index}
                   onSelect={() => handleItemClick(value)}
                 >
                   <div className="flex items-center">
                   {label}
                   </div>
                 </CommandItem>
               ))}
           </CommandList>
         </Command>
         </div>}
    </div>)
}
