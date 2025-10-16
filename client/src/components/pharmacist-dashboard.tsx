import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { dispenseDrugSchema, type DispenseDrug, type Drug } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Package, Activity, Clock, Loader2, Pill } from "lucide-react";

export function PharmacistDashboard() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");

  const { data: drugs, isLoading } = useQuery<Drug[]>({
    queryKey: ["/api/drugs"],
  });

  const form = useForm<DispenseDrug>({
    resolver: zodResolver(dispenseDrugSchema),
    defaultValues: {
      productId: "",
      quantity: 1,
    },
  });

  const dispenseMutation = useMutation({
    mutationFn: async (data: DispenseDrug) => {
      const res = await apiRequest("POST", "/api/drugs/dispense", data);
      return await res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/drugs"] });
      toast({
        title: "Drug dispensed successfully",
        description: data.message || "Stock has been updated",
      });
      form.reset();
    },
    onError: (error: Error) => {
      toast({
        variant: "destructive",
        title: "Failed to dispense drug",
        description: error.message,
      });
    },
  });

  const totalDrugs = drugs?.length || 0;
  const totalStock = drugs?.reduce((sum, drug) => sum + (drug.stock || 0), 0) || 0;
  const availableDrugs = drugs?.filter((drug) => (drug.stock || 0) > 0).length || 0;

  const filteredDrugs = drugs?.filter((drug) =>
    drug.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    drug.productId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">Pharmacist Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Dispense medications and manage pharmacy operations
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover-elevate transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold" data-testid="text-total-drugs">{totalDrugs}</div>
            <p className="text-xs text-muted-foreground mt-1">
              In pharmacy catalog
            </p>
          </CardContent>
        </Card>

        <Card className="hover-elevate transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Stock</CardTitle>
            <Activity className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold" data-testid="text-total-stock">{totalStock}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Units ready to dispense
            </p>
          </CardContent>
        </Card>

        <Card className="hover-elevate transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Drugs</CardTitle>
            <Clock className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-chart-2" data-testid="text-available-drugs">{availableDrugs}</div>
            <p className="text-xs text-muted-foreground mt-1">
              In stock now
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Quick Dispense</CardTitle>
            <CardDescription>Dispense medication to patients</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit((data) => dispenseMutation.mutate(data))}
                className="space-y-4"
              >
                <FormField
                  control={form.control}
                  name="productId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Product ID</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., MED-001"
                          data-testid="input-product-id"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="quantity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Quantity</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="1"
                          placeholder="1"
                          data-testid="input-quantity"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="w-full"
                  disabled={dispenseMutation.isPending}
                  data-testid="button-dispense"
                >
                  {dispenseMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Dispensing...
                    </>
                  ) : (
                    "Dispense Drug"
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Inventory</CardTitle>
            <CardDescription>Available drugs for dispensing</CardDescription>
            <div className="pt-4">
              <Input
                placeholder="Search by name or product ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="max-w-md"
                data-testid="input-search"
              />
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            ) : filteredDrugs && filteredDrugs.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left px-4 py-3 text-sm font-semibold">Product ID</th>
                      <th className="text-left px-4 py-3 text-sm font-semibold">Name</th>
                      <th className="text-left px-4 py-3 text-sm font-semibold">Stock</th>
                      <th className="text-left px-4 py-3 text-sm font-semibold">Price</th>
                      <th className="text-left px-4 py-3 text-sm font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDrugs.map((drug, index) => (
                      <tr
                        key={drug.id}
                        className={index % 2 === 0 ? "bg-muted/50" : ""}
                        data-testid={`row-drug-${drug.id}`}
                      >
                        <td className="px-4 py-3 font-mono text-sm">{drug.productId}</td>
                        <td className="px-4 py-3 font-medium">{drug.name}</td>
                        <td className="px-4 py-3 font-mono">{drug.stock || 0}</td>
                        <td className="px-4 py-3 font-mono">${drug.price || "N/A"}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex px-2 py-1 rounded-md text-xs font-medium ${
                              (drug.stock || 0) === 0
                                ? "bg-destructive/10 text-destructive"
                                : (drug.stock || 0) < 10
                                ? "bg-chart-3/10 text-chart-3"
                                : "bg-chart-2/10 text-chart-2"
                            }`}
                          >
                            {(drug.stock || 0) === 0
                              ? "Out of Stock"
                              : (drug.stock || 0) < 10
                              ? "Low Stock"
                              : "Available"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : searchQuery ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Package className="h-12 w-12 text-muted-foreground/50 mb-4" />
                <h3 className="text-lg font-semibold mb-2">No results found</h3>
                <p className="text-sm text-muted-foreground">
                  Try adjusting your search query
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Pill className="h-12 w-12 text-muted-foreground/50 mb-4" />
                <h3 className="text-lg font-semibold mb-2">No inventory yet</h3>
                <p className="text-sm text-muted-foreground">
                  Drugs will appear here once they are added to the system
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
