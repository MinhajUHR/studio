"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Package, Building, MapPin } from "lucide-react";
import RequestDeliveryDialog from "./request-delivery-dialog";
import { getUserData } from "@/lib/data";


interface CollectionDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function CollectionDialog({
  isOpen,
  setIsOpen,
}: CollectionDialogProps) {
  const [collectionType, setCollectionType] = useState<"delivery" | "in-person" | null>(null);
  const [isRequestDeliveryDialogOpen, setIsRequestDeliveryDialogOpen] = useState(false);
  const [userPoints, setUserPoints] = useState(0);

  useEffect(() => {
    async function loadData() {
        const user = await getUserData();
        setUserPoints(user.points);
    }
    if (isOpen) {
        loadData();
    }
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    setCollectionType(null);
  };
  
  const handleRequestDeliveryClick = () => {
      if(userPoints >= 10){
        setIsRequestDeliveryDialogOpen(true);
        setIsOpen(false);
      }
  }

  return (
    <>
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle>Choose Collection Method</DialogTitle>
            <DialogDescription>
              How would you like to turn in your collected items?
            </DialogDescription>
          </DialogHeader>

          {collectionType === null && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
              <Button
                variant="outline"
                className="h-28 flex flex-col gap-2"
                onClick={handleRequestDeliveryClick}
                disabled={userPoints < 10}
              >
                <Package className="h-8 w-8 text-primary" />
                <span>Request for Delivery</span>
                 {userPoints < 10 && (
                    <span className="text-xs text-destructive">(Min. 10 bottles)</span>
                )}
              </Button>
              <Button
                variant="outline"
                className="h-28 flex flex-col gap-2"
                onClick={() => setCollectionType("in-person")}
              >
                <Building className="h-8 w-8 text-primary" />
                <span>In-Person Drop-off</span>
              </Button>
            </div>
          )}
          
          {collectionType === 'in-person' && (
             <div className="py-4 space-y-4 animate-in fade-in-50">
                <DialogHeader>
                    <DialogTitle>In-Person Drop-off Location</DialogTitle>
                    <DialogDescription>
                       You can drop off your bottles at the following location. No minimum quantity required.
                    </DialogDescription>
                </DialogHeader>
                <div className="p-4 border rounded-lg bg-secondary">
                    <div className="flex items-center gap-3">
                        <MapPin className="h-6 w-6 text-primary"/>
                        <p className="font-semibold text-primary-foreground">Shukrabbad Jame Mosjid</p>
                    </div>
                </div>
                 <div className="aspect-video w-full">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.916091091535!2d90.37583681543363!3d23.75038879462799!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8ac20cff65b%3A0x89921c33349a5b3c!2sShukrabad%20Jame%20Masjid!5e0!3m2!1sen!2sbd!4v1684742787722!5m2!1sen!2sbd"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
                <Button variant="outline" onClick={() => setCollectionType(null)}>Back</Button>
            </div>
          )}

        </DialogContent>
      </Dialog>
      <RequestDeliveryDialog
        isOpen={isRequestDeliveryDialogOpen}
        setIsOpen={setIsRequestDeliveryDialogOpen}
      />
    </>
  );
}
