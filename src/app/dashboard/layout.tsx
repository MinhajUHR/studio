
"use client";

import React, { useEffect, useState, type ReactNode, useCallback } from "react";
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
import { Hand, Landmark, LogOut, User, Recycle, History } from "lucide-react";
import UpdateBioDialog from "@/components/update-bio-dialog";
import WithdrawalDialog from "@/components/withdrawal-dialog";
import CollectionDialog from "@/components/collection-dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import WithdrawalStatusDialog from "@/components/withdrawal-status-dialog";
import { getAppData, getUserData, type User as UserType } from "@/lib/data";

const MIN_WITHDRAWAL_AMOUNT = 20;

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);
  const [totalEarnings, setTotalEarnings] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  
  const [isBioDialogOpen, setIsBioDialogOpen] = useState(false);
  const [isWithdrawalDialogOpen, setIsWithdrawalDialogOpen] = useState(false);
  const [isCollectionDialogOpen, setIsCollectionDialogOpen] = useState(false);
  const [isWithdrawalStatusDialogOpen, setIsWithdrawalStatusDialogOpen] = useState(false);
  const [key, setKey] = useState(0); // To force re-render on data change

  const loadData = useCallback(async () => {
    const userRole = localStorage.getItem("userRole");
    if (!userRole) {
      router.push("/login");
      return;
    }

    setIsLoading(true);
    const [user, appData] = await Promise.all([getUserData(), getAppData()]);

    if (!user) {
        // This can happen if localStorage is cleared or corrupted
        localStorage.removeItem("userRole");
        localStorage.removeItem("loggedInUserId");
        router.push("/login");
        return;
    }

    setCurrentUser(user);
    const earnings = user.points * appData.todaysValue;
    setTotalEarnings(earnings);
    setIsLoading(false);
  }, [router]);

  useEffect(() => {
    loadData();
  }, [loadData, key]);

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("loggedInUserId");
    router.push("/login");
  };

  const handleOpenDialog = (setter: (isOpen: boolean) => void) => {
    setKey(prev => prev + 1); // Re-fetch data for all dialogs
    setter(true);
  }

  const isWithdrawalDisabled = totalEarnings < MIN_WITHDRAWAL_AMOUNT;

  if (isLoading || !currentUser) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
         <div className="sec-loading">
            <div className="one"></div>
         </div>
      </div>
    );
  }
  
  const username = currentUser.name || "User";

  return (
    <TooltipProvider>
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
                      src={currentUser.picture || `https://i.pravatar.cc/150?u=${username}`}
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
                <DropdownMenuItem onClick={() => handleOpenDialog(setIsBioDialogOpen)} className="cursor-pointer">
                  <User className="mr-2 h-4 w-4" />
                  <span>Update Bio</span>
                </DropdownMenuItem>
                
                <Tooltip>
                    <TooltipTrigger asChild>
                        <div className="relative"> 
                            <DropdownMenuItem 
                                onClick={() => !isWithdrawalDisabled && handleOpenDialog(setIsWithdrawalDialogOpen)} 
                                className="cursor-pointer"
                                disabled={isWithdrawalDisabled}
                            >
                                <Landmark className="mr-2 h-4 w-4" />
                                <span>Withdraw</span>
                            </DropdownMenuItem>
                        </div>
                    </TooltipTrigger>
                    {isWithdrawalDisabled && (
                        <TooltipContent side="left" align="center">
                            <p>You need at least ৳{MIN_WITHDRAWAL_AMOUNT} to withdraw.</p>
                        </TooltipContent>
                    )}
                </Tooltip>

                <DropdownMenuItem onClick={() => handleOpenDialog(setIsWithdrawalStatusDialogOpen)} className="cursor-pointer">
                  <History className="mr-2 h-4 w-4" />
                  <span>Withdrawal Status</span>
                </DropdownMenuItem>
                
                <DropdownMenuItem onClick={() => handleOpenDialog(setIsCollectionDialogOpen)} className="cursor-pointer">
                  <Hand className="mr-2 h-4 w-4" />
                  <span>Collection</span>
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
           {React.cloneElement(children as React.ReactElement, { layoutKey: key })}
        </main>
        <UpdateBioDialog
          isOpen={isBioDialogOpen}
          setIsOpen={setIsBioDialogOpen}
          onBioUpdate={() => setKey(prev => prev + 1)} // This will trigger a re-render
        />
        <WithdrawalDialog
          isOpen={isWithdrawalDialogOpen}
          setIsOpen={setIsWithdrawalDialogOpen}
        />
        <CollectionDialog
          isOpen={isCollectionDialogOpen}
          setIsOpen={setIsCollectionDialogOpen}
        />
        <WithdrawalStatusDialog
          isOpen={isWithdrawalStatusDialogOpen}
          setIsOpen={setIsWithdrawalStatusDialogOpen}
        />
      </div>
    </TooltipProvider>
  );
}
