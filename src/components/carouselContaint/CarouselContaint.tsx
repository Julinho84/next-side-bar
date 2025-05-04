import React, { useEffect } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { Button } from '../ui/button';

export default function CarouselContaint<T>(
  {
    classMainname,
    listElement,
    childrenItem,
    childrenItemNano,
    classCarouselContentName,
    classCarouselItemName,
    showArrow = true,
    showCustomPadding = false,
    ...carouselProps
  }: {
    classMainname?: string;
    listElement: Array<T>;
    childrenItem: (item: T) => React.ReactNode;
    childrenItemNano?: (item: T) => React.ReactNode;
    classCarouselContentName?: string;
    classCarouselItemName?: string;
    showArrow?: boolean;
    showCustomPadding?: boolean;
  } & React.ComponentProps<typeof Carousel>
) {
  const [api, setApi] = React.useState<CarouselApi>();
  // const [currentlistElement, setCurrentlistElement] = React.useState<T | null>(null);

  // useEffect(() => {
  //   if (!api) {
  //     return;
  //   }
  //   const current = api.selectedScrollSnap();
  //   setCurrentlistElement(listElement[current]);

  //   api.on("select", () => {
  //     const current = api.selectedScrollSnap();
  //     setCurrentlistElement(listElement[current]);
  //   });
  // }, [api, listElement]);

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
                <CarouselItem key={index} className={classCarouselItemName}>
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
