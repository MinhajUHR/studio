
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
import { useEffect, useState } from "react";
import { getWithdrawalHistory, type WithdrawalRequest } from "@/lib/data";

interface WithdrawalStatusDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function WithdrawalStatusDialog({
  isOpen,
  setIsOpen,
}: WithdrawalStatusDialogProps) {
    const [history, setHistory] = useState<WithdrawalRequest[]>([]);

    useEffect(() => {
        async function loadHistory() {
            // This needs to be dynamic later, for now we hardcode the user
            const data = await getWithdrawalHistory('user123');
            setHistory(data);
        }
        if (isOpen) {
            loadHistory();
        }
    }, [isOpen]);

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
              {history.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.date}</TableCell>
                  <TableCell>৳{item.amount.toFixed(2)}</TableCell>
                  <TableCell>{item.method}</TableCell>
                  <TableCell className="text-right">
                    <Badge
                      variant={item.status === "Done" ? "default" : "secondary"}
                      className={
                        item.status === "Done"
                          ? "bg-primary/80"
                          : item.status === "Processing" ? "bg-accent/80 text-accent-foreground" : ""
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
