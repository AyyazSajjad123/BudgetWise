import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PlusCircle } from "lucide-react";
import { getBudgets, getCategories } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Budget } from "@/lib/types";

export default function BudgetsPage() {
  const budgets: Budget[] = getBudgets();
  const categories = getCategories().filter(c => c.type === 'expense');
  const emptyStateImage = PlaceHolderImages.find(p => p.id === 'empty-state-budgets');

  const getProgressColor = (value: number) => {
    if (value > 90) return "bg-red-600";
    if (value > 75) return "bg-yellow-500";
    return "bg-primary";
  };

  return (
    <div className="flex-1 space-y-4 p-4 sm:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Budgets
        </h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" /> Add Budget
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Create New Budget</DialogTitle>
              <DialogDescription>
                Set a spending limit for a category this month.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="category" className="text-right">
                  Category
                </Label>
                <Select>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="limit" className="text-right">
                  Limit
                </Label>
                <Input
                  id="limit"
                  type="number"
                  placeholder="e.g., 5000"
                  className="col-span-3"
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Set Budget</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Monthly Budget Progress</CardTitle>
          <CardDescription>
            Keep an eye on your spending for July 2024.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {budgets.length > 0 ? (
            <div className="space-y-6">
              {budgets.map((budget) => {
                const progress = (budget.spent / budget.limit) * 100;
                const remaining = budget.limit - budget.spent;
                return (
                  <div key={budget.id}>
                    <div className="flex justify-between items-end mb-1">
                      <h3 className="font-semibold">{budget.category.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">{formatCurrency(remaining)}</span> remaining
                      </p>
                    </div>
                     <Progress value={progress} className="h-3" indicatorClassName={getProgressColor(progress)} />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>{formatCurrency(budget.spent)} spent</span>
                      <span>Limit: {formatCurrency(budget.limit)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
             <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg">
                {emptyStateImage && (
                  <Image
                    src={emptyStateImage.imageUrl}
                    alt={emptyStateImage.description}
                    width={200}
                    height={133}
                    className="mb-4 rounded-lg"
                    data-ai-hint={emptyStateImage.imageHint}
                  />
                )}
                <h3 className="text-xl font-semibold mb-2 font-headline">No Budgets Set</h3>
                <p className="text-muted-foreground mb-4">Create your first budget to start tracking your spending.</p>
                 <Dialog>
                  <DialogTrigger asChild>
                    <Button>
                      <PlusCircle className="mr-2 h-4 w-4" /> Add Budget
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Create New Budget</DialogTitle>
                    </DialogHeader>
                    {/* Simplified for empty state */}
                     <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="category-2" className="text-right">Category</Label>
                        <Select>
                          <SelectTrigger className="col-span-3"><SelectValue placeholder="Select a category" /></SelectTrigger>
                          <SelectContent>
                             {categories.map(cat => (
                              <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="limit-2" className="text-right">Limit</Label>
                        <Input id="limit-2" type="number" className="col-span-3" />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="submit">Set Budget</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
