import React, { useEffect } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"

export default function CarouselContaint<T>(
  {
    classMainname,
    listElement,
    childrenItem,
    childrenItemNano,
    classCarouselContentName,
    classCarouselItemName,
    showArrow = true,
    ...carouselProps
  }: {
    classMainname?: string;
    listElement: Array<T>;
    childrenItem: (item: T) => React.ReactNode;
    childrenItemNano?: (item: T) => React.ReactNode;
    classCarouselContentName?: string;
    classCarouselItemName?: string;
    showArrow?: boolean;
  } & React.ComponentProps<typeof Carousel>
) {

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

  return (
    <div className={classMainname}>
      <Carousel {...carouselProps}>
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
    </div>
  );
};
