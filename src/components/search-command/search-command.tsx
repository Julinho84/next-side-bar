"use client"

import type React from "react"
import { FormEvent,useState, useEffect, useRef } from "react"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type Product from '@/domain/Product';

export default function SearchCommand(
  {placeholder,lsProduct,searchQuery='',setSearchQuery,onSelected,
   handleSearchClick, handleSuggestionClickRoute }
    :{placeholder:string,lsProduct:Array<Product>
      ,searchQuery:string,setSearchQuery:(value:string) => void
    onSelected:(event: FormEvent, { suggestion, method}
      :{suggestion:Product,method:string})=> void,
    handleSearchClick:(e: React.FormEvent<HTMLElement>)=> void,
    handleSuggestionClickRoute:(suggestion: string) => void })

{
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const handleClickOutside = (event: MouseEvent) => {
    // valid if the event is not in the div
    if (searchContainerRef.current 
        && !searchContainerRef.current.contains(event.target as Node)) {
      setSuggestions([]);
      setShowSuggestions(false);
      setSearchQuery('');
    }
  }

  // Handle click outside to close suggestions
  useEffect(() => {
    // attach the event out this component
    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      setSuggestions([]);
      setShowSuggestions(false);
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, []);

  // Filter suggestions based on input
  useEffect(() => {
    if(searchQuery) {
      if (searchQuery.trim().length > 0) {
        const filteredSuggestions = lsProduct.filter(product =>
          product.name.toLowerCase()
          .normalize("NFD").replace(/\u0300 \u836f/g,"")
          .includes(searchQuery.toLowerCase()),
        )
        setSuggestions(filteredSuggestions)
        setShowSuggestions(true)
      } else {
        setSuggestions([])
        setShowSuggestions(false)
      }
   }
  }, [searchQuery])


  const handleSuggestionClick = (suggestion: string) => {
    setShowSuggestions(false);
    setSuggestions([]);
    handleSuggestionClickRoute(suggestion);
  }

  const handleSearchClickInner =  (e: React.FormEvent<HTMLElement>) => {
    e.preventDefault();
    setSearchQuery('');
    setSuggestions([]);
    setShowSuggestions(false);
    handleSearchClick(e);
   } 

  return (
    <div className="relative max-w-full" ref={searchContainerRef}>
      <form onSubmit={handleSearchClickInner} className="flex w-full">
        <Input
          type="text"
          placeholder="¿Qué estás buscando?"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={`rounded-r-none 
                      border-r-0 
                      focus-visible:ring-0 
                      focus-visible:ring-offset-0
                      placeholder:text-foreground-500`}
          onFocus={() => searchQuery.trim() && setShowSuggestions(true)}
        />
        <Button type="submit" className="rounded-l-none bg-red-600 hover:bg-red-700" size="icon">
          <Search className="h-4 w-4" />
          <span className="sr-only">Search</span>
        </Button>
      </form>

      {/* Suggestions dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="bg-background absolute z-10 mt-1 w-full rounded-md border shadow-lg">
          <ul className="max-h-60 overflow-auto py-1 text-base">
            {suggestions.map((suggestion,_increment) => (
              <li
                key={_increment}
                className="cursor-pointer px-4 py-2 hover:bg-gray-100"
                onClick={() => handleSuggestionClick(suggestion.name)}
              >
                <div className="flex items-center">
                  <Search className="mr-2 h-4 w-4 text-gray-400" />
                  <span className="text-sm">{suggestion.name}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* No results message */}
      { 
    
          showSuggestions && searchQuery && suggestions.length === 0 && (
            <div className="bg-background absolute z-10 mt-1 w-full rounded-md border p-4 shadow-lg">
              <p className="text-center text-sm text-gray-500">No se encontraron resultados</p>
            </div>
          )
      }
    </div>
  )
}

