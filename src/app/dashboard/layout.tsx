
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
import { Hand, Landmark, LogOut, User, Recycle, History } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import UpdateBioDialog from "@/components/update-bio-dialog";
import WithdrawalDialog from "@/components/withdrawal-dialog";
import CollectionDialog from "@/components/collection-dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import WithdrawalStatusDialog from "@/components/withdrawal-status-dialog";
import { getAppData, getUserData } from "@/lib/data";

const MIN_WITHDRAWAL_AMOUNT = 20;

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [userRole, setUserRole] = useState<string | null>(null);
  const [userImage, setUserImage] = useState<string | null>(null);
  const [username, setUsername] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [isBioDialogOpen, setIsBioDialogOpen] = useState(false);
  const [isWithdrawalDialogOpen, setIsWithdrawalDialogOpen] = useState(false);
  const [isCollectionDialogOpen, setIsCollectionDialogOpen] = useState(false);
  const [isWithdrawalStatusDialogOpen, setIsWithdrawalStatusDialogOpen] = useState(false);
  const [totalEarnings, setTotalEarnings] = useState(0);

  useEffect(() => {
    const role = localStorage.getItem("userRole");
    const signedUpUser = localStorage.getItem("signedUpUser");
    
    if (!role) {
      router.push("/login");
      return;
    } 
    
    async function loadData() {
        setUserRole(role);
        const [user, appData] = await Promise.all([getUserData(), getAppData()]);
        const earnings = user.points * appData.todaysValue;
        setTotalEarnings(earnings);

        if (signedUpUser) {
            const localUserData = JSON.parse(signedUpUser);
            setUserImage(localUserData.picture || null);
            setUsername(localUserData.signedUpUsername || role);
        } else {
            setUsername(user.name || role);
            setUserImage(user.picture || null);
        }
        setIsLoading(false);
    }

    loadData();

  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("signedUpUser");
    router.push("/login");
  };

  const isWithdrawalDisabled = totalEarnings < MIN_WITHDRAWAL_AMOUNT;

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
                
                <Tooltip>
                    <TooltipTrigger asChild>
                        <div className="relative"> 
                            <DropdownMenuItem 
                                onClick={() => !isWithdrawalDisabled && setIsWithdrawalDialogOpen(true)} 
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

                <DropdownMenuItem onClick={() => setIsWithdrawalStatusDialogOpen(true)} className="cursor-pointer">
                  <History className="mr-2 h-4 w-4" />
                  <span>Withdrawal Status</span>
                </DropdownMenuItem>
                
                <DropdownMenuItem onClick={() => setIsCollectionDialogOpen(true)} className="cursor-pointer">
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
        <WithdrawalStatusDialog
          isOpen={isWithdrawalStatusDialogOpen}
          setIsOpen={setIsWithdrawalStatusDialogOpen}
        />
      </div>
    </TooltipProvider>
  );
}
