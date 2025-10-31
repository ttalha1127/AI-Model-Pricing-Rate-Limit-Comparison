import { useState, useMemo } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Download, ArrowUpDown, Search } from "lucide-react";
import { allPricingData, allRateLimitData } from "./data/pricing-data";

export function PricingComparison() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState<string>("all");
  const [selectedTier, setSelectedTier] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedUsageTier, setSelectedUsageTier] = useState<string>("all");
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: "asc" | "desc";
  } | null>(null);

  // Helper function for badge variants
  const getPlatformBadgeVariant = (platform: string): "default" | "secondary" | "outline" | "destructive" => {
    switch (platform) {
      case "OpenAI":
      case "Claude":
        return "default";
      case "Google":
      case "DeepSeek":
        return "secondary";
      case "Groq":
        return "outline";
      default:
        return "secondary";
    }
  };

  // Get unique platforms
  const platforms = useMemo(() => {
    const platformSet = new Set(allPricingData.map(item => item.platform));
    return Array.from(platformSet).sort();
  }, []);

  // Get unique categories for pricing
  const pricingCategories = useMemo(() => {
    const cats = new Set(allPricingData.map(item => item.category));
    return Array.from(cats).sort();
  }, [allPricingData]);

  // Get unique categories for rate limits
  const rateLimitCategories = useMemo(() => {
    const cats = new Set(allRateLimitData.map(item => item.category));
    return Array.from(cats).sort();
  }, [allRateLimitData]);

  // Get unique usage tiers for rate limits
  const usageTiers = useMemo(() => {
    const tiers = new Set(allRateLimitData.map(item => item.usageTier));
    return Array.from(tiers).sort();
  }, [allRateLimitData]);

  // Filter and sort pricing data
  const filteredPricingData = useMemo(() => {
    let data = allPricingData;

    // Filter by platform
    if (selectedPlatform !== "all") {
      data = data.filter((item) => item.platform === selectedPlatform);
    }

    // Filter by tier
    if (selectedTier !== "all") {
      data = data.filter((item) => item.tier === selectedTier);
    }

    // Filter by category
    if (selectedCategory !== "all") {
      data = data.filter((item) => item.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      data = data.filter(
        (item) =>
          item.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.platform.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort data
    if (sortConfig) {
      data.sort((a, b) => {
        const aValue = a[sortConfig.key as keyof typeof a];
        const bValue = b[sortConfig.key as keyof typeof b];

        if (aValue === null || aValue === undefined || aValue === "-") return 1;
        if (bValue === null || bValue === undefined || bValue === "-") return -1;

        const aNum = typeof aValue === "string" ? parseFloat(aValue.replace(/[$,]/g, "")) : aValue;
        const bNum = typeof bValue === "string" ? parseFloat(bValue.replace(/[$,]/g, "")) : bValue;

        if (!isNaN(aNum) && !isNaN(bNum)) {
          if (aNum < bNum) return sortConfig.direction === "asc" ? -1 : 1;
          if (aNum > bNum) return sortConfig.direction === "asc" ? 1 : -1;
        }

        // String comparison
        if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    return data;
  }, [allPricingData, selectedPlatform, selectedTier, selectedCategory, searchTerm, sortConfig]);

  // Filter and sort rate limit data
  const filteredRateLimitData = useMemo(() => {
    let data = allRateLimitData;

    // Filter by platform
    if (selectedPlatform !== "all") {
      data = data.filter((item) => item.platform === selectedPlatform);
    }

    // Filter by usage tier
    if (selectedUsageTier !== "all") {
      data = data.filter((item) => item.usageTier === selectedUsageTier);
    }

    // Filter by category
    if (selectedCategory !== "all") {
      data = data.filter((item) => item.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      data = data.filter(
        (item) =>
          item.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.platform.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return data;
  }, [allRateLimitData, selectedPlatform, selectedUsageTier, selectedCategory, searchTerm]);

  const handleSort = (key: string) => {
    setSortConfig((current) => {
      if (!current || current.key !== key) {
        return { key, direction: "asc" };
      }
      if (current.direction === "asc") {
        return { key, direction: "desc" };
      }
      return null;
    });
  };

  const exportToCSV = (type: "pricing" | "rateLimit") => {
    let csvData: string;
    
    if (type === "pricing") {
      const headers = ["Platform", "Model", "Tier", "Category", "Input", "Cached Input", "Output"];
      const rows = filteredPricingData.map((item) => [
        item.platform,
        item.model,
        item.tier,
        item.category,
        item.input,
        item.cachedInput || "-",
        item.output,
      ]);

      csvData = [
        headers.join(","),
        ...rows.map((row) => row.join(",")),
      ].join("\n");
    } else {
      const headers = ["Platform", "Model", "Usage Tier", "Category", "RPM", "TPM", "RPD", "Other"];
      const rows = filteredRateLimitData.map((item) => [
        item.platform,
        item.model,
        item.usageTier,
        item.category,
        item.rpm,
        item.tpm,
        item.rpd,
        item.other || "-",
      ]);

      csvData = [
        headers.join(","),
        ...rows.map((row) => row.join(",")),
      ].join("\n");
    }

    const blob = new Blob([csvData], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ai-model-${type}-comparison.csv`;
    a.click();
  };

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <div className="mb-8">
        <h1 className="mb-2">AI Model Pricing & Rate Limit Comparison</h1>
        <p className="text-gray-600">
          Compare pricing and rate limits across OpenAI, Google, Groq, DeepSeek, and Claude models.
        </p>
      </div>

      <Tabs defaultValue="pricing" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="pricing">Pricing</TabsTrigger>
          <TabsTrigger value="rateLimit">Rate Limits</TabsTrigger>
        </TabsList>

        <TabsContent value="pricing">
          {/* Pricing Filters */}
          <div className="mb-6 flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search models..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Platform" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Platforms</SelectItem>
                {platforms.map((platform) => (
                  <SelectItem key={platform} value={platform}>
                    {platform}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedTier} onValueChange={setSelectedTier}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Pricing Tier" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tiers</SelectItem>
                <SelectItem value="Standard">Standard</SelectItem>
                <SelectItem value="Batch">Batch</SelectItem>
                <SelectItem value="Flex">Flex</SelectItem>
                <SelectItem value="Priority">Priority</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {pricingCategories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button onClick={() => exportToCSV("pricing")} variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
          </div>

          {/* Results count */}
          <div className="mb-4">
            <Badge variant="secondary">
              {filteredPricingData.length} models found
            </Badge>
          </div>

          {/* Pricing Table */}
          <div className="border rounded-lg bg-white shadow-sm">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="min-w-[120px]">
                      <Button
                        variant="ghost"
                        onClick={() => handleSort("platform")}
                        className="h-8 p-0 hover:bg-transparent"
                      >
                        Platform
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                      </Button>
                    </TableHead>
                    <TableHead className="min-w-[200px]">
                      <Button
                        variant="ghost"
                        onClick={() => handleSort("model")}
                        className="h-8 p-0 hover:bg-transparent"
                      >
                        Model
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                      </Button>
                    </TableHead>
                    <TableHead className="min-w-[100px]">
                      <Button
                        variant="ghost"
                        onClick={() => handleSort("tier")}
                        className="h-8 p-0 hover:bg-transparent"
                      >
                        Tier
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                      </Button>
                    </TableHead>
                    <TableHead className="min-w-[150px]">
                      <Button
                        variant="ghost"
                        onClick={() => handleSort("category")}
                        className="h-8 p-0 hover:bg-transparent"
                      >
                        Category
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                      </Button>
                    </TableHead>
                    <TableHead className="min-w-[120px]">
                      <Button
                        variant="ghost"
                        onClick={() => handleSort("input")}
                        className="h-8 p-0 hover:bg-transparent"
                      >
                        Input (per 1M tokens)
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                      </Button>
                    </TableHead>
                    <TableHead className="min-w-[140px]">
                      <Button
                        variant="ghost"
                        onClick={() => handleSort("cachedInput")}
                        className="h-8 p-0 hover:bg-transparent"
                      >
                        Cached Input
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                      </Button>
                    </TableHead>
                    <TableHead className="min-w-[120px]">
                      <Button
                        variant="ghost"
                        onClick={() => handleSort("output")}
                        className="h-8 p-0 hover:bg-transparent"
                      >
                        Output
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                      </Button>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPricingData.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                        No models found matching your criteria
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredPricingData.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <Badge variant={getPlatformBadgeVariant(item.platform)}>
                            {item.platform}
                          </Badge>
                        </TableCell>
                        <TableCell>{item.model}</TableCell>
                        <TableCell>
                          <span className="text-sm text-gray-600">{item.tier}</span>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{item.category}</Badge>
                        </TableCell>
                        <TableCell>{item.input}</TableCell>
                        <TableCell>
                          <span className={item.cachedInput === "-" ? "text-gray-400" : ""}>
                            {item.cachedInput || "-"}
                          </span>
                        </TableCell>
                        <TableCell>{item.output}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Summary Stats */}
          {filteredPricingData.length > 0 && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="border rounded-lg p-4 bg-white">
                <div className="text-sm text-gray-600 mb-1">Lowest Input Price</div>
                <div className="text-2xl">
                  {Math.min(
                    ...filteredPricingData
                      .map((d) => parseFloat(d.input.replace(/[$,]/g, "")))
                      .filter((n) => !isNaN(n))
                  ).toFixed(3)}
                  $
                </div>
              </div>
              <div className="border rounded-lg p-4 bg-white">
                <div className="text-sm text-gray-600 mb-1">Lowest Output Price</div>
                <div className="text-2xl">
                  {Math.min(
                    ...filteredPricingData
                      .map((d) => parseFloat(d.output.replace(/[$,]/g, "")))
                      .filter((n) => !isNaN(n))
                  ).toFixed(3)}
                  $
                </div>
              </div>
              <div className="border rounded-lg p-4 bg-white">
                <div className="text-sm text-gray-600 mb-1">Total Models</div>
                <div className="text-2xl">{filteredPricingData.length}</div>
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="rateLimit">
          {/* Rate Limit Filters */}
          <div className="mb-6 flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search models..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Platform" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Platforms</SelectItem>
                {platforms.map((platform) => (
                  <SelectItem key={platform} value={platform}>
                    {platform}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedUsageTier} onValueChange={setSelectedUsageTier}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Usage Tier" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Usage Tiers</SelectItem>
                {usageTiers.map((tier) => (
                  <SelectItem key={tier} value={tier}>
                    {tier}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {rateLimitCategories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button onClick={() => exportToCSV("rateLimit")} variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
          </div>

          {/* Results count */}
          <div className="mb-4">
            <Badge variant="secondary">
              {filteredRateLimitData.length} rate limits found
            </Badge>
          </div>

          {/* Rate Limit Table */}
          <div className="border rounded-lg bg-white shadow-sm">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="min-w-[120px]">Platform</TableHead>
                    <TableHead className="min-w-[200px]">Model</TableHead>
                    <TableHead className="min-w-[120px]">Usage Tier</TableHead>
                    <TableHead className="min-w-[150px]">Category</TableHead>
                    <TableHead className="min-w-[120px]">RPM</TableHead>
                    <TableHead className="min-w-[120px]">TPM</TableHead>
                    <TableHead className="min-w-[120px]">RPD</TableHead>
                    <TableHead className="min-w-[200px]">Other Info</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRateLimitData.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                        No rate limits found matching your criteria
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredRateLimitData.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <Badge variant={getPlatformBadgeVariant(item.platform)}>
                            {item.platform}
                          </Badge>
                        </TableCell>
                        <TableCell>{item.model}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{item.usageTier}</Badge>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm text-gray-600">{item.category}</span>
                        </TableCell>
                        <TableCell>{item.rpm}</TableCell>
                        <TableCell>{item.tpm}</TableCell>
                        <TableCell>{item.rpd}</TableCell>
                        <TableCell className="text-sm text-gray-600">
                          {item.other || "-"}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Usage Tier Info */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="border rounded-lg p-4 bg-white">
              <h3 className="mb-3">OpenAI Usage Tiers</h3>
              <div className="space-y-2 text-sm">
                <div><span className="font-medium">Free:</span> $0 spent</div>
                <div><span className="font-medium">Tier 1:</span> $5 paid</div>
                <div><span className="font-medium">Tier 2:</span> $50 paid + 7 days</div>
                <div><span className="font-medium">Tier 3:</span> $100 paid + 7 days</div>
                <div><span className="font-medium">Tier 4:</span> $250 paid + 14 days</div>
                <div><span className="font-medium">Tier 5:</span> $1,000 paid + 30 days</div>
              </div>
            </div>
            <div className="border rounded-lg p-4 bg-white">
              <h3 className="mb-3">Google Usage Tiers</h3>
              <div className="space-y-2 text-sm">
                <div><span className="font-medium">Free:</span> Eligible countries only</div>
                <div><span className="font-medium">Tier 1:</span> Billing account linked</div>
                <div><span className="font-medium">Tier 2:</span> {">"}$250 spent + 30 days</div>
                <div><span className="font-medium">Tier 3:</span> {">"}$1,000 spent + 30 days</div>
              </div>
            </div>
            <div className="border rounded-lg p-4 bg-white">
              <h3 className="mb-3">Groq Usage Tiers</h3>
              <div className="space-y-2 text-sm">
                <div><span className="font-medium">Free:</span> Basic tier with limited usage</div>
                <div><span className="font-medium">Developer:</span> Higher limits for production</div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
