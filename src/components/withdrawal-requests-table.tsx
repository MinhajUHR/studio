
"use client";

import { useEffect, useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { getWithdrawalHistory, approveWithdrawalRequest, type WithdrawalRequest } from '@/lib/data';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Check, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function WithdrawalRequestsTable() {
    const [requests, setRequests] = useState<WithdrawalRequest[]>([]);
    const [isLoading, setIsLoading] = useState<Record<string, boolean>>({});
    const { toast } = useToast();
    const [key, setKey] = useState(0);

    useEffect(() => {
        async function loadRequests() {
            const allRequests = await getWithdrawalHistory();
            setRequests(allRequests);
        }
        loadRequests();
    }, [key]);

    const handleApprove = async (requestId: string) => {
        setIsLoading(prev => ({...prev, [requestId]: true}));
        await approveWithdrawalRequest(requestId);
        setKey(prev => prev + 1); // Re-fetch data
        setIsLoading(prev => ({...prev, [requestId]: false}));
        toast({
            title: "Success",
            description: "Withdrawal request has been approved."
        })
    }

    const getAccountInfo = (request: WithdrawalRequest) => {
        switch (request.method) {
            case 'bkash':
                return `bKash: ${request.accountInfo.bkashNumber}`;
            case 'nagad':
                return `Nagad: ${request.accountInfo.nagadNumber}`;
            case 'Bank Transfer':
                return `${request.accountInfo.bankName} - A/C: ${request.accountInfo.accountNumber}`;
            default:
                return 'N/A';
        }
    }

    return (
    <TooltipProvider>
       <Card>
        <CardHeader>
            <CardTitle>Withdrawal Requests</CardTitle>
            <CardDescription>Review and approve user withdrawal requests.</CardDescription>
        </CardHeader>
        <CardContent>
             <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>User</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Method</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {requests.map((request) => (
                    <TableRow key={request.id}>
                        <TableCell>{request.date}</TableCell>
                        <TableCell className="font-medium">{request.userName}</TableCell>
                        <TableCell>৳{request.amount.toFixed(2)}</TableCell>
                        <TableCell>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <span className="underline decoration-dotted cursor-pointer">{request.method}</span>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>{getAccountInfo(request)}</p>
                                </TooltipContent>
                            </Tooltip>
                        </TableCell>
                        <TableCell>
                            <Badge
                                variant={request.status === "Done" ? "default" : "secondary"}
                                className={
                                    request.status === "Done"
                                    ? "bg-primary/80"
                                    : request.status === "Processing" ? "bg-accent/80 text-accent-foreground" : ""
                                }
                                >
                                {request.status}
                            </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                           {request.status === 'Processing' && (
                               <Button 
                                 variant="default" 
                                 size="sm" 
                                 onClick={() => handleApprove(request.id)}
                                 disabled={isLoading[request.id]}
                                >
                                {isLoading[request.id] ? (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin"/>
                                ) : (
                                    <Check className="mr-2 h-4 w-4" />
                                )}
                                 Approve
                               </Button>
                           )}
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
            </Table>>
        </CardContent>
       </Card>
    </TooltipProvider>
    );
}
