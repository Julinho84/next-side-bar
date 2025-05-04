import { SidebarProvider, SidebarTrigger,SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/appSideBar/app-sidebar"
import TopHeader from "@/components/topHeader/TopHeader";
import React from "react";
import { ScreenWidthProvider } from "@/context/ScreenWidthContext";
import { DialogProvider } from "@/context/DialogContext";
import DialogContentComponent from "@/components/dialog/DialogContentComponent";
import ModalSell from "@/components/modalSell/ModalSell";
import FooterPage from "@/components/footerPage/FooterPage";

 
export default function Layout({ children }: { children: React.ReactNode }) {
  const staticPathImages = process.env.NEXT_PUBLIC_PATH_IMAGES ?? '';
  const staticPathSite = process.env.NEXT_PUBLIC_PATH_SITE ?? '';
  const extension = `${process.env.IS_PROD?.toLowerCase() === 'true'? '.html': ''}`;

  

  return (<>
    <ScreenWidthProvider>
      <DialogProvider>
        <SidebarProvider defaultOpen={false}> 
          <AppSidebar staticPath={`${staticPathSite}${staticPathImages}`} side="right" />
          <SidebarInset>
          <header className="flex flex-row sm:max-2xl:flex-row-reverse 2xl:flex-row-reverse 3xl:flex-row-reverse h-16 shrink-0 items-center gap-2 px-4">
              <TopHeader staticPath={`${staticPathSite}${staticPathImages}`} />
            <SidebarTrigger className="ml-1 p-2 rounded-full bg-gray-200 hover:bg-gray-300"/>
            </header>
            <main className="container py-4 px-18 sm:max-2xl:px-8 sm:max-2xl:py-1 min-h-full justify-center">
              {children}
            </main>
            <footer className="container w-full">
                <FooterPage  extension={extension} />
            </footer>
            <DialogContentComponent title="Finalizar la compra" >
              <ModalSell />
            </DialogContentComponent>
          </SidebarInset>
        </SidebarProvider>
      </DialogProvider>
    </ScreenWidthProvider>
    </>
  )
}