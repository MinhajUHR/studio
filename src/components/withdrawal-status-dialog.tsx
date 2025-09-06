
"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { History } from "lucide-react";

// Mock data, in a real app this would come from an API
const MOCK_WITHDRAWAL_HISTORY = [
  {
    date: "2024-08-15",
    amount: 50.75,
    method: "bKash",
    status: "Done",
  },
  {
    date: "2024-09-01",
    amount: 120.0,
    method: "Bank Transfer",
    status: "Processing",
  },
  {
    date: "2024-07-20",
    amount: 35.5,
    method: "Nagad",
    status: "Done",
  },
];

interface WithdrawalStatusDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function WithdrawalStatusDialog({
  isOpen,
  setIsOpen,
}: WithdrawalStatusDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <History className="h-6 w-6 text-primary" />
            <DialogTitle>Withdrawal Status</DialogTitle>
          </div>
          <DialogDescription>
            Here is the history of your recent withdrawal requests.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Method</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_WITHDRAWAL_HISTORY.map((item, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{item.date}</TableCell>
                  <TableCell>৳{item.amount.toFixed(2)}</TableCell>
                  <TableCell>{item.method}</TableCell>
                  <TableCell className="text-right">
                    <Badge
                      variant={item.status === "Done" ? "default" : "secondary"}
                      className={
                        item.status === "Done"
                          ? "bg-primary/80"
                          : "bg-accent/80 text-accent-foreground"
                      }
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </DialogContent>
    </Dialog>
  );
}
