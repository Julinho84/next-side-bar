import Category from "@/domain/Category";
import CartCategory from "@/components/cartCategory/CartCategory";

function CategoryContent(
  { listCategory,staticPathImage,pathSite,extension } : 
  { listCategory : Array<Category>,staticPathImage:string
    ,pathSite:string,extension:string }
) {
  return ( 
    <>
        <div className="grid sm:max-2xl:grid-cols-3 2xl:grid-cols-3 grid-cols-2 gap-2 w-full">
                  {
                      listCategory?.length <= 0 ? (
                      <div className="py-2"></div>
                    ) : (
                      <>
                        { listCategory.map((item, index) => (
                          <CartCategory key={index} categoria={item} 
                              staticPathImage={staticPathImage}
                              pathSite={pathSite}
                              extension={extension}/>
                            )
                        )}   
                      </>     
                    )
                  }
        </div>
</>);
}
export default CategoryContent;