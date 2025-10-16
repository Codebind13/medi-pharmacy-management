import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { type Drug } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Loader2, Pill, AlertCircle, CheckCircle2, Calendar } from "lucide-react";

export function PatientDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Drug[] | null>(null);

  const { data: allDrugs, isLoading: isLoadingAll } = useQuery<Drug[]>({
    queryKey: ["/api/drugs"],
  });

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setSearchResults(null);
      return;
    }

    const results = allDrugs?.filter((drug) =>
      drug.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      drug.productId.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setSearchResults(results || []);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const availableDrugs = allDrugs?.filter((drug) => (drug.stock || 0) > 0).length || 0;
  const totalDrugs = allDrugs?.length || 0;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">Patient Portal</h1>
        <p className="text-muted-foreground mt-2">
          Search for medications and check availability
        </p>
      </div>

      <Card className="border-2 border-primary/20">
        <CardHeader>
          <CardTitle className="text-2xl">Search Medications</CardTitle>
          <CardDescription>
            Find drugs by name or product ID to check availability and pricing
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              placeholder="Search by drug name or product ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="h-12 text-base"
              data-testid="input-search"
            />
            <Button
              size="lg"
              onClick={handleSearch}
              data-testid="button-search"
            >
              <Search className="h-5 w-5 mr-2" />
              Search
            </Button>
          </div>
          <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
            <span>{availableDrugs} of {totalDrugs} medications available</span>
          </div>
        </CardContent>
      </Card>

      {isLoadingAll ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : searchResults !== null ? (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">
              Search Results ({searchResults.length})
            </h2>
            <Button
              variant="outline"
              onClick={() => {
                setSearchResults(null);
                setSearchQuery("");
              }}
              data-testid="button-clear"
            >
              Clear Search
            </Button>
          </div>

          {searchResults.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {searchResults.map((drug) => {
                const inStock = (drug.stock || 0) > 0;
                const lowStock = (drug.stock || 0) < 10 && inStock;

                return (
                  <Card
                    key={drug.id}
                    className="hover-elevate transition-shadow"
                    data-testid={`card-drug-${drug.id}`}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <CardTitle className="text-lg">{drug.name}</CardTitle>
                          <CardDescription className="font-mono text-xs mt-1">
                            {drug.productId}
                          </CardDescription>
                        </div>
                        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Pill className="h-6 w-6 text-primary" />
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Price:</span>
                        <span className="text-lg font-bold font-mono">
                          ${drug.price || "N/A"}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Stock:</span>
                        <Badge
                          className={`${
                            inStock
                              ? lowStock
                                ? "bg-chart-3/10 text-chart-3 border-chart-3/20"
                                : "bg-chart-2/10 text-chart-2 border-chart-2/20"
                              : "bg-destructive/10 text-destructive border-destructive/20"
                          }`}
                          variant="outline"
                        >
                          {inStock
                            ? lowStock
                              ? `${drug.stock} left`
                              : `${drug.stock} available`
                            : "Out of Stock"}
                        </Badge>
                      </div>

                      {drug.expiryDate && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span>Expires: {drug.expiryDate}</span>
                        </div>
                      )}

                      <div className="pt-2 border-t">
                        {inStock ? (
                          <div className="flex items-center gap-2 text-sm text-chart-2">
                            <CheckCircle2 className="h-4 w-4" />
                            <span className="font-medium">Available for purchase</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-sm text-destructive">
                            <AlertCircle className="h-4 w-4" />
                            <span className="font-medium">Currently unavailable</span>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <Search className="h-12 w-12 text-muted-foreground/50 mb-4" />
                <h3 className="text-lg font-semibold mb-2">No results found</h3>
                <p className="text-sm text-muted-foreground">
                  No drugs match "{searchQuery}". Try a different search term.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Available Medications</CardTitle>
            <CardDescription>Browse all drugs currently in stock</CardDescription>
          </CardHeader>
          <CardContent>
            {allDrugs && allDrugs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allDrugs
                  .filter((drug) => (drug.stock || 0) > 0)
                  .map((drug) => {
                    const lowStock = (drug.stock || 0) < 10;

                    return (
                      <Card
                        key={drug.id}
                        className="hover-elevate transition-shadow"
                        data-testid={`card-drug-${drug.id}`}
                      >
                        <CardHeader>
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1">
                              <CardTitle className="text-lg">{drug.name}</CardTitle>
                              <CardDescription className="font-mono text-xs mt-1">
                                {drug.productId}
                              </CardDescription>
                            </div>
                            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                              <Pill className="h-6 w-6 text-primary" />
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Price:</span>
                            <span className="text-lg font-bold font-mono">
                              ${drug.price || "N/A"}
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Stock:</span>
                            <Badge
                              className={`${
                                lowStock
                                  ? "bg-chart-3/10 text-chart-3 border-chart-3/20"
                                  : "bg-chart-2/10 text-chart-2 border-chart-2/20"
                              }`}
                              variant="outline"
                            >
                              {lowStock ? `${drug.stock} left` : `${drug.stock} available`}
                            </Badge>
                          </div>

                          {drug.expiryDate && (
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Calendar className="h-4 w-4" />
                              <span>Expires: {drug.expiryDate}</span>
                            </div>
                          )}

                          <div className="pt-2 border-t flex items-center gap-2 text-sm text-chart-2">
                            <CheckCircle2 className="h-4 w-4" />
                            <span className="font-medium">Available for purchase</span>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Pill className="h-12 w-12 text-muted-foreground/50 mb-4" />
                <h3 className="text-lg font-semibold mb-2">No medications available</h3>
                <p className="text-sm text-muted-foreground">
                  Check back later for available medications
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
