import React, { useEffect,useState, useRef } from 'react';
import PhotoSwipe from "photoswipe"
import { useScreenWidth } from "@/context/ScreenWidthContext";
import "photoswipe/dist/photoswipe.css"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import{ GalleryItem,itemsGalery } from '@/utils';
import Product from '@/domain/Product';
import { useAppDispatch } from '@/store';
import { CartActionsSaga } from '@/store/sagas/cart';



export default function CarouselContaintProduct(
  {
    classMainname,
    listElement,
    childrenItem,
    childrenItemNano,
    classCarouselContentName,
    classCarouselItemName,
    showArrow = true,
    showCustomPadding = false,
    product,
    ...carouselProps
  }: {
    classMainname?: string;
    listElement: Array<string>;
    childrenItem: (item: string) => React.ReactNode;
    childrenItemNano?: (item: string) => React.ReactNode;
    classCarouselContentName?: string;
    classCarouselItemName?: string;
    showArrow?: boolean;
    showCustomPadding?: boolean;
    product:Product;
  } & React.ComponentProps<typeof Carousel>
) {
  const staticPathImages = process.env.NEXT_PUBLIC_PATH_IMAGES ?? '';
  const staticPathSite = process.env.NEXT_PUBLIC_PATH_SITE ?? '';
  const dispatch = useAppDispatch();
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const pswpRef = useRef<PhotoSwipe | null>(null);
  const {screenWidth } = useScreenWidth();
  const isSmaller:boolean = screenWidth < 640 ? true : false;

   const itemGalaries:Array<GalleryItem>= itemsGalery({listElement:listElement,
                                                      staticPathSite: staticPathSite, 
                                                      staticPathImages: staticPathImages,
                                                      isSmaller: isSmaller});
  // const addItem = (item:Product) => {
  //         console.log('Ingreso aca');
  //         item.composeName = item.nameShort;
  //         dispatch(CartActionsSaga.addBuy(item));
  // };
  
  useEffect(() => {
    // Only initialize PhotoSwipe when an image is selected
    if (selectedIndex !== null) {
      const options = {
        dataSource: itemGalaries.map((item) => ({
          ...item
        })),
        index: selectedIndex,
        wheelToZoom: true,
        spacing: 0.5,
        pinchToClose: false,
        closeOnVerticalDrag: true,
        arrowKeys: true,
        allowPanToNext: false,
        errorMsg: 'La foto no se encuentra disponible',
      }

      // Initialize PhotoSwipe
      const pswp = new PhotoSwipe(options)

      //Add custom close button
      // pswp.on("uiRegister", () => {
      //   pswp.ui?.registerElement({
      //     name: "custom-add-button",
      //     order: 9,
      //     isButton: true,
      //     html: `<button class="flex flex-col place-items-center 
      //               bg-destructive text-background 
      //               shadow-xs hover:bg-destructive/50 
      //               hover:cursor-pointer 
      //               rounded-md
      //               p-2
      //               focus-visible:ring-destructive/20 
      //               dark:focus-visible:ring-destructive/40 
      //               dark:bg-destructive/60
      //               fixed bottom-[30%] left-[70%]
      //               lg:max-2xl:left-[60%]
      //               2xl:left-[60%]">
      //               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shopping-basket-icon lucide-shopping-basket"><path d="m15 11-1 9"/><path d="m19 11-4-7"/><path d="M2 11h20"/><path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4"/><path d="M4.5 15.5h15"/><path d="m5 11 4-7"/><path d="m9 11 1 9"/></svg>
      //               <span>Añadir</span>
      //            </button>`,
      //     onInit: (el) => {
      //       el.addEventListener("click", () => {
      //         console.log('hizo click aqui');
      //         addItem(product);
      //       })
      //     },
      //   })
      // })

      // Handle close event
      pswp.on("close", () => {
        setSelectedIndex(null)
      })

      pswp.init()
      pswpRef.current = pswp

      return () => {
        pswp.destroy()
        pswpRef.current = null
      }
    }
  }, [listElement, selectedIndex])

  const Wrapper = ({ children }: { children?: React.ReactNode }) => {
    return children ? React.Children.map(children, (child) =>
      React.isValidElement(child) && typeof child.props === "object"
        ? React.cloneElement(child as React.ReactElement<any>, {
            ...child.props, // Spread original props
          })
        : <></> 
      )
    :<></>
  };

  const handleThumbnailClick = (index: number) => {
    api?.scrollTo(index)
  }

  return (
    <div className={classMainname}>
      <Carousel setApi={setApi} {...carouselProps}>
        <CarouselContent className={classCarouselContentName}>
          {listElement.length > 0
            ? listElement.map((item, index) => (
                <CarouselItem key={index} className={classCarouselItemName} 
                  onClick={() => setSelectedIndex(index)}>
                      {Wrapper({ children: childrenItem(item) })}
                </CarouselItem>
              ))
            : <></>}
        </CarouselContent>
        {showArrow && <CarouselPrevious />}
        {showArrow && <CarouselNext />}
      </Carousel>
      {
        showCustomPadding && 
        <Carousel>
            <CarouselContent className="flex gap-1">
              {listElement.length > 0 && childrenItemNano
                ? listElement.map((item, index) => (
                    <CarouselItem key={index} 
                      className="basis-1/4 max-h-[8vh] sm:max-h-[10vh] md:max-h-[13vh] lg:max-h-[17vh] xl:max-h-[20vh] 2xl:max-h-[20vh]"
                                 onClick={() => handleThumbnailClick(index)}>
                         <div className="rounded-md" onClick={() => handleThumbnailClick(index)}>
                          {Wrapper({ children: childrenItemNano(item) })}
                          </div>
                    </CarouselItem>
                  ))
                : <></>}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
      }
      <div className="flex gap-1">
        <hr/>
      </div>
    </div>
  );
};
