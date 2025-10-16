import { useQuery } from "@tanstack/react-query";
import { type Drug } from "@shared/schema";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, TrendingUp, AlertTriangle, Loader2, Pill } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export function SupplierDashboard() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: drugs, isLoading } = useQuery<Drug[]>({
    queryKey: ["/api/drugs"],
  });

  const totalDrugs = drugs?.length || 0;
  const totalStock = drugs?.reduce((sum, drug) => sum + (drug.stock || 0), 0) || 0;
  const lowStock = drugs?.filter((drug) => (drug.stock || 0) < 10).length || 0;

  const filteredDrugs = drugs?.filter((drug) =>
    drug.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    drug.productId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">Supplier Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Monitor inventory levels and track stock across all products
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
              Available in inventory
            </p>
          </CardContent>
        </Card>

        <Card className="hover-elevate transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Stock</CardTitle>
            <TrendingUp className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold" data-testid="text-total-stock">{totalStock}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Units in warehouse
            </p>
          </CardContent>
        </Card>

        <Card className="hover-elevate transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock Items</CardTitle>
            <AlertTriangle className="h-5 w-5 text-chart-3" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-chart-3" data-testid="text-low-stock">{lowStock}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Need restocking
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Inventory Overview</CardTitle>
          <CardDescription>Complete list of all drugs in stock</CardDescription>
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
                    <th className="text-left px-4 py-3 text-sm font-semibold">Drug Name</th>
                    <th className="text-left px-4 py-3 text-sm font-semibold">Stock Level</th>
                    <th className="text-left px-4 py-3 text-sm font-semibold">Price</th>
                    <th className="text-left px-4 py-3 text-sm font-semibold">Manufacture Date</th>
                    <th className="text-left px-4 py-3 text-sm font-semibold">Expiry Date</th>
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
                      <td className="px-4 py-3">
                        <span className="font-mono">{drug.stock || 0}</span> units
                      </td>
                      <td className="px-4 py-3 font-mono">${drug.price || "N/A"}</td>
                      <td className="px-4 py-3 font-mono text-sm text-muted-foreground">
                        {drug.manufactureDate || "N/A"}
                      </td>
                      <td className="px-4 py-3 font-mono text-sm text-muted-foreground">
                        {drug.expiryDate || "N/A"}
                      </td>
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
                            : "In Stock"}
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
  );
}
