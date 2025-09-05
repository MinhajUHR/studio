"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Hand, Landmark, LogOut, Package, Recycle, User } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import UpdateBioDialog from "@/components/update-bio-dialog";
import WithdrawalDialog from "@/components/withdrawal-dialog";
import CollectionDialog from "@/components/collection-dialog";
import RequestDeliveryDialog from "@/components/request-delivery-dialog";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [userRole, setUserRole] = useState<string | null>(null);
  const [userImage, setUserImage] = useState<string | null>(null);
  const [username, setUsername] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [isBioDialogOpen, setIsBioDialogOpen] = useState(false);
  const [isWithdrawalDialogOpen, setIsWithdrawalDialogOpen] = useState(false);
  const [isCollectionDialogOpen, setIsCollectionDialogOpen] = useState(false);
  const [isRequestOrderDialogOpen, setIsRequestOrderDialogOpen] = useState(false);


  useEffect(() => {
    const role = localStorage.getItem("userRole");
    const signedUpUser = localStorage.getItem("signedUpUser");
    
    if (!role) {
      router.push("/login");
    } else {
      setUserRole(role);
      if (signedUpUser) {
        const userData = JSON.parse(signedUpUser);
        setUserImage(userData.picture || null);
        setUsername(userData.signedUpUsername || role);
      } else {
        setUsername(role);
      }
      setIsLoading(false);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("signedUpUser");
    router.push("/login");
  };

  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b bg-card px-4 md:px-6">
          <div className="flex items-center gap-2">
            <Recycle className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-primary font-headline">
              বাঁচো
            </span>
          </div>
          <Skeleton className="h-8 w-8 rounded-full" />
        </header>
        <main className="flex-1 p-4 md:p-8">
          <Skeleton className="w-full h-64 rounded-lg" />
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6 z-10">
        <div className="flex items-center gap-2 text-lg font-semibold md:text-base">
          <Recycle className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold text-primary font-headline">
            বাঁচো
          </span>
        </div>
        <div className="flex w-full items-center justify-end gap-4 md:ml-auto md:gap-2 lg:gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="icon" className="rounded-full">
                <Avatar>
                  <AvatarImage
                    src={userImage || `https://i.pravatar.cc/150?u=${username}`}
                    alt="@user"
                  />
                  <AvatarFallback>
                    {username?.[0].toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <span className="sr-only">Toggle user menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="capitalize cursor-pointer">
                {username} Profile
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setIsBioDialogOpen(true)} className="cursor-pointer">
                <User className="mr-2 h-4 w-4" />
                <span>Update Bio</span>
              </DropdownMenuItem>
               <DropdownMenuItem onClick={() => setIsWithdrawalDialogOpen(true)} className="cursor-pointer">
                <Landmark className="mr-2 h-4 w-4" />
                <span>Withdraw</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setIsCollectionDialogOpen(true)} className="cursor-pointer">
                <Hand className="mr-2 h-4 w-4" />
                <span>Collection</span>
              </DropdownMenuItem>
               <DropdownMenuItem onClick={() => setIsRequestOrderDialogOpen(true)} className="cursor-pointer">
                 <Package className="mr-2 h-4 w-4" />
                 <span>Request for Order</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Logout</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        {children}
      </main>
      <UpdateBioDialog
        isOpen={isBioDialogOpen}
        setIsOpen={setIsBioDialogOpen}
      />
      <WithdrawalDialog
        isOpen={isWithdrawalDialogOpen}
        setIsOpen={setIsWithdrawalDialogOpen}
      />
      <CollectionDialog
        isOpen={isCollectionDialogOpen}
        setIsOpen={setIsCollectionDialogOpen}
      />
      <RequestDeliveryDialog
        isOpen={isRequestOrderDialogOpen}
        setIsOpen={setIsRequestOrderDialogOpen}
      />
    </div>
  );
}
