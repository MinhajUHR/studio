"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Lightbulb, Loader2 } from "lucide-react";
import {
  suggestTodaysValue,
  type SuggestTodaysValueOutput,
} from "@/ai/flows/suggest-todays-value";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { getAppData, updateTodaysValue, type AppData } from "@/lib/data";
import { Skeleton } from "./ui/skeleton";

const valueSchema = z.object({
  newValue: z.coerce.number().min(0, "Value must be positive."),
});

export default function AdminPanel() {
  const { toast } = useToast();
  const [appData, setAppData] = useState<AppData | null>(null);
  const [suggestion, setSuggestion] = useState<SuggestTodaysValueOutput | null>(
    null
  );
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const data = await getAppData();
      setAppData(data);
    }
    fetchData();
  }, []);

  const form = useForm<z.infer<typeof valueSchema>>({
    resolver: zodResolver(valueSchema),
    values: {
      newValue: appData?.todaysValue ?? 0,
    },
  });

  const handleUpdateValue = async (values: z.infer<typeof valueSchema>) => {
    setIsUpdating(true);
    const updatedData = await updateTodaysValue(values.newValue);
    setAppData(updatedData);
    setIsUpdating(false);
    toast({
      title: "Success",
      description: `Today's Value has been updated to ৳${values.newValue}.`,
    });
  };

  const handleGetSuggestion = async () => {
    if (!appData) return;
    setIsSuggesting(true);
    setSuggestion(null);
    try {
      const result = await suggestTodaysValue({
        totalBottlesCollected: appData.totalBottlesCollected,
        activeUsersCount: appData.activeUsersCount,
      });
      setSuggestion(result);
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: "Could not get a suggestion.",
        variant: "destructive",
      });
    }
    setIsSuggesting(false);
  };

  const applySuggestion = () => {
    if (suggestion) {
      form.setValue("newValue", suggestion.suggestedValue, {
        shouldValidate: true,
      });
      toast({
        title: "Suggestion Applied",
        description: "The suggested value has been filled in the form.",
      });
    }
  };
  
  if (!appData) {
      return (
          <div className="grid gap-6 lg:grid-cols-2">
              <div className="space-y-6">
                 <Skeleton className="h-40 w-full" />
                 <Skeleton className="h-56 w-full" />
              </div>
              <Skeleton className="h-96 w-full" />
          </div>
      )
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Current Value</CardTitle>
            <CardDescription>
              This is the current value used for earnings calculation.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold font-headline text-primary">
              ৳{appData.todaysValue.toFixed(4)}
            </p>
            <p className="text-xs text-muted-foreground">per point</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Update Today's Value</CardTitle>
            <CardDescription>
              Set a new value. This will affect all user earnings calculations.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(handleUpdateValue)}
                className="space-y-4"
              >
                <FormField
                  control={form.control}
                  name="newValue"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>New Value</FormLabel>
                      <FormControl>
                        <Input type="number" step="0.0001" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isUpdating}>
                   {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                   {isUpdating ? "Updating..." : "Update Value"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>AI Value Suggestion</CardTitle>
          <CardDescription>
            Get an AI-powered suggestion for an optimal "Today's Value" based on
            current system metrics.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between text-sm p-3 bg-muted rounded-md">
            <span>Total Bottles Collected:</span>
            <span className="font-semibold">
              {appData.totalBottlesCollected.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between text-sm p-3 bg-muted rounded-md">
            <span>Active Users:</span>
            <span className="font-semibold">
              {appData.activeUsersCount.toLocaleString()}
            </span>
          </div>
          <Button
            onClick={handleGetSuggestion}
            disabled={isSuggesting}
            className="w-full"
          >
            {isSuggesting ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Lightbulb className="mr-2 h-4 w-4" />
            )}
            {isSuggesting ? "Analyzing..." : "Suggest New Value"}
          </Button>

          {suggestion && (
            <div className="p-4 border rounded-lg bg-secondary space-y-3 animate-in fade-in-50">
              <p className="text-sm text-secondary-foreground">Suggested Value:</p>
              <p className="text-3xl font-bold text-primary font-headline">
                ৳{suggestion.suggestedValue.toFixed(4)}
              </p>
              <p className="text-sm text-secondary-foreground">Reasoning:</p>
              <p className="text-sm text-muted-foreground italic">
                "{suggestion.reasoning}"
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={applySuggestion}
                className="mt-2"
              >
                Apply Suggestion
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
