import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
  } from "@/components/ui/dialog"
import React from 'react';
import { useDialogWidth } from "@/context/DialogContext"

  export default function DialogContentComponent(
    { children, title }: 
    { children: React.ReactNode, title: string}) {
    
    const { isSettingsOpen, setIsSettingsOpen } = useDialogWidth();

    return (
        <Dialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
            <DialogContent className="sm:max-2xl:w-full 2xl:w-full 3xl:w-full">
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                </DialogHeader>
                {children}
            </DialogContent>
        </Dialog>
    )
    }