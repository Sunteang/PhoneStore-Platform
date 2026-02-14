import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Filter, SlidersHorizontal, X } from "lucide-react";
import Layout from "@/components/layout/Layout";
import PhoneCard from "@/components/phones/PhoneCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import { phones, brands, categories } from "@/data/phones";
import { LogoImage } from "@/components/LogoImage";

const Phones = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [filters, setFilters] = useState({
    search: searchParams.get("search") || "",
    brand: searchParams.get("brand") || "",
    category: searchParams.get("category") || "",
    condition: searchParams.get("condition") || "",
    priceRange: [0, 1500] as [number, number],
    sortBy: "featured",
  });

  const filteredPhones = useMemo(() => {
    let result = [...phones];

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        (phone) =>
          phone.name.toLowerCase().includes(searchLower) ||
          phone.brand.toLowerCase().includes(searchLower)
      );
    }

    // Brand filter
    if (filters.brand) {
      result = result.filter(
        (phone) => phone.brand.toLowerCase() === filters.brand.toLowerCase()
      );
    }

    // Category filter
    if (filters.category) {
      result = result.filter((phone) => phone.category === filters.category);
    }

    // Condition filter
    if (filters.condition) {
      result = result.filter((phone) => phone.condition === filters.condition);
    }

    // Price range filter
    result = result.filter(
      (phone) =>
        phone.price >= filters.priceRange[0] &&
        phone.price <= filters.priceRange[1]
    );

    // Sorting
    switch (filters.sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        // In a real app, this would sort by date
        result.reverse();
        break;
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [filters]);

  const activeFiltersCount = [
    filters.brand,
    filters.category,
    filters.condition,
    filters.priceRange[0] > 0 || filters.priceRange[1] < 1500,
  ].filter(Boolean).length;

  const clearFilters = () => {
    setFilters({
      search: "",
      brand: "",
      category: "",
      condition: "",
      priceRange: [0, 1500],
      sortBy: "featured",
    });
    setSearchParams({});
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Brand */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold">Brand</Label>
        <Select
          value={filters.brand}
          onValueChange={(value) =>
            setFilters({ ...filters, brand: value === "all" ? "" : value })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="All Brands" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Brands</SelectItem>
            {brands.map((brand) => (
              <SelectItem key={brand.id} value={brand.name.toLowerCase()}>
                <div className="flex items-center gap-2">
                  <LogoImage
                    logo={brand.logo}
                    name={brand.name}
                    size={20}
                  />
                  <span>{brand.name}</span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Category */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold">Category</Label>
        <Select
          value={filters.category}
          onValueChange={(value) =>
            setFilters({ ...filters, category: value === "all" ? "" : value })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                {category.icon} {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Condition */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold">Condition</Label>
        <Select
          value={filters.condition}
          onValueChange={(value) =>
            setFilters({ ...filters, condition: value === "all" ? "" : value })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Any Condition" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any Condition</SelectItem>
            <SelectItem value="new">New</SelectItem>
            <SelectItem value="like-new">Like New</SelectItem>
            <SelectItem value="good">Good</SelectItem>
            <SelectItem value="fair">Fair</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Price Range */}
      <div className="space-y-3">
        <Label className="text-sm font-semibold">
          Price Range: ${filters.priceRange[0]} - ${filters.priceRange[1]}
        </Label>
        <Slider
          value={filters.priceRange}
          min={0}
          max={1500}
          step={50}
          onValueChange={(value) =>
            setFilters({ ...filters, priceRange: value as [number, number] })
          }
          className="mt-2"
        />
      </div>

      {/* Clear Filters */}
      {activeFiltersCount > 0 && (
        <Button variant="outline" className="w-full" onClick={clearFilters}>
          <X className="h-4 w-4 mr-2" />
          Clear All Filters
        </Button>
      )}
    </div>
  );

  return (
    <>
      <Helmet>
        <title>All Phones - SunteangPhone</title>
        <meta
          name="description"
          content="Browse our complete collection of smartphones. Filter by brand, price, condition, and more."
        />
      </Helmet>
      <Layout>
        <div className="container py-8 md:py-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-2">All Phones</h1>
            <p className="text-muted-foreground">
              {filteredPhones.length} phones found
            </p>
          </motion.div>

          <div className="flex gap-8">
            {/* Desktop Filters */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-24 bg-card rounded-2xl border border-border p-6 shadow-card">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-semibold flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    Filters
                  </h2>
                  {activeFiltersCount > 0 && (
                    <Badge variant="secondary">{activeFiltersCount}</Badge>
                  )}
                </div>
                <FilterContent />
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <Input
                  type="search"
                  placeholder="Search phones..."
                  value={filters.search}
                  onChange={(e) =>
                    setFilters({ ...filters, search: e.target.value })
                  }
                  className="flex-1"
                />
                <div className="flex gap-2">
                  <Select
                    value={filters.sortBy}
                    onValueChange={(value) =>
                      setFilters({ ...filters, sortBy: value })
                    }
                  >
                    <SelectTrigger className="w-[160px]">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="featured">Featured</SelectItem>
                      <SelectItem value="newest">Newest</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                    </SelectContent>
                  </Select>

                  {/* Mobile Filter Button */}
                  <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                    <SheetTrigger asChild className="lg:hidden">
                      <Button variant="outline" className="relative">
                        <SlidersHorizontal className="h-4 w-4 mr-2" />
                        Filters
                        {activeFiltersCount > 0 && (
                          <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center">
                            {activeFiltersCount}
                          </Badge>
                        )}
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-80">
                      <SheetHeader>
                        <SheetTitle>Filters</SheetTitle>
                      </SheetHeader>
                      <div className="mt-6">
                        <FilterContent />
                      </div>
                    </SheetContent>
                  </Sheet>
                </div>
              </div>

              {/* Phone Grid */}
              {filteredPhones.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredPhones.map((phone, index) => (
                    <PhoneCard key={phone.id} phone={phone} index={index} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-muted-foreground text-lg mb-4">
                    No phones match your filters
                  </p>
                  <Button variant="outline" onClick={clearFilters}>
                    Clear All Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Phones;
