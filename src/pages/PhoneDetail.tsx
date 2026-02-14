import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  Heart,
  ShoppingCart,
  Star,
  Minus,
  Plus,
  ChevronLeft,
  Shield,
  Truck,
  RefreshCw,
  Check,
} from "lucide-react";
import Layout from "@/components/layout/Layout";
import PhoneCard from "@/components/phones/PhoneCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getPhoneById, phones } from "@/data/phones";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

const PhoneDetail = () => {
  const { id } = useParams<{ id: string }>();
  const phone = getPhoneById(id || "");
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!phone) {
    return (
      <Layout>
        <div className="container py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Phone not found</h1>
          <Link to="/phones">
            <Button>Back to Phones</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const inWishlist = isInWishlist(phone.id);
  const images = phone.images || [phone.image];
  const relatedPhones = phones
    .filter((p) => p.brand === phone.brand && p.id !== phone.id)
    .slice(0, 4);

  const discount = phone.originalPrice
    ? Math.round(((phone.originalPrice - phone.price) / phone.originalPrice) * 100)
    : 0;

  return (
    <>
      <Helmet>
        <title>{phone.name} - SunteangPhone</title>
        <meta
          name="description"
          content={`${phone.name} - ${phone.description}. ${phone.specs.display}, ${phone.specs.processor}, ${phone.specs.camera}. Starting at $${phone.price}.`}
        />
      </Helmet>
      <Layout>
        <div className="container py-8 md:py-12">
          {/* Breadcrumb */}
          <Link
            to="/phones"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-smooth mb-6"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Phones
          </Link>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Images */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="aspect-square bg-muted rounded-2xl overflow-hidden">
                <img
                  src={images[selectedImage]}
                  alt={phone.name}
                  className="h-full w-full object-cover"
                />
              </div>
              {images.length > 1 && (
                <div className="flex gap-2">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={cn(
                        "w-20 h-20 rounded-lg overflow-hidden border-2 transition-smooth",
                        selectedImage === i
                          ? "border-primary"
                          : "border-transparent hover:border-muted"
                      )}
                    >
                      <img
                        src={img}
                        alt={`${phone.name} ${i + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Brand & Badges */}
              <div className="flex items-center gap-3">
                <Badge variant="secondary">{phone.brand}</Badge>
                {phone.condition !== "new" && (
                  <Badge variant="outline">
                    {phone.condition === "like-new"
                      ? "Like New"
                      : phone.condition.charAt(0).toUpperCase() +
                        phone.condition.slice(1)}
                  </Badge>
                )}
                {discount > 0 && (
                  <Badge className="bg-destructive text-destructive-foreground">
                    -{discount}% OFF
                  </Badge>
                )}
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl font-bold">{phone.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "h-5 w-5",
                        i < Math.floor(phone.rating)
                          ? "fill-primary text-primary"
                          : "text-muted"
                      )}
                    />
                  ))}
                </div>
                <span className="font-medium">{phone.rating}</span>
                <span className="text-muted-foreground">
                  ({phone.reviews.toLocaleString()} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-primary">
                  ${phone.price}
                </span>
                {phone.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through">
                    ${phone.originalPrice}
                  </span>
                )}
              </div>

              {/* Stock */}
              <div className="flex items-center gap-2">
                {phone.stock > 0 ? (
                  <>
                    <Check className="h-4 w-4 text-accent" />
                    <span className="text-accent font-medium">
                      In Stock ({phone.stock} available)
                    </span>
                  </>
                ) : (
                  <span className="text-destructive font-medium">Out of Stock</span>
                )}
              </div>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed">
                {phone.description}
              </p>

              {/* Quantity & Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center border border-border rounded-lg">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() =>
                      setQuantity(Math.min(phone.stock, quantity + 1))
                    }
                    disabled={quantity >= phone.stock}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>

                <Button
                  size="lg"
                  className="flex-1"
                  onClick={() => addToCart(phone, quantity)}
                  disabled={phone.stock === 0}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Add to Cart
                </Button>

                <Button
                  variant={inWishlist ? "default" : "outline"}
                  size="lg"
                  onClick={() =>
                    inWishlist
                      ? removeFromWishlist(phone.id)
                      : addToWishlist(phone)
                  }
                >
                  <Heart
                    className={cn("h-5 w-5", inWishlist && "fill-current")}
                  />
                </Button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                <div className="flex flex-col items-center text-center p-3 rounded-lg bg-muted/50">
                  <Shield className="h-5 w-5 text-primary mb-2" />
                  <span className="text-xs font-medium">1 Year Warranty</span>
                </div>
                <div className="flex flex-col items-center text-center p-3 rounded-lg bg-muted/50">
                  <Truck className="h-5 w-5 text-primary mb-2" />
                  <span className="text-xs font-medium">Free Delivery</span>
                </div>
                <div className="flex flex-col items-center text-center p-3 rounded-lg bg-muted/50">
                  <RefreshCw className="h-5 w-5 text-primary mb-2" />
                  <span className="text-xs font-medium">7-Day Returns</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="specs" className="mt-12">
            <TabsList className="w-full justify-start border-b border-border rounded-none bg-transparent h-auto p-0">
              <TabsTrigger
                value="specs"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3"
              >
                Specifications
              </TabsTrigger>
              <TabsTrigger
                value="description"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-3"
              >
                Description
              </TabsTrigger>
            </TabsList>
            <TabsContent value="specs" className="pt-6">
              <div className="grid md:grid-cols-2 gap-4">
                {Object.entries(phone.specs).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex justify-between p-4 rounded-lg bg-muted/50"
                  >
                    <span className="text-muted-foreground capitalize">
                      {key}
                    </span>
                    <span className="font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="description" className="pt-6">
              <p className="text-muted-foreground leading-relaxed max-w-3xl">
                {phone.description}
              </p>
            </TabsContent>
          </Tabs>

          {/* Related Phones */}
          {relatedPhones.length > 0 && (
            <section className="mt-16">
              <h2 className="text-2xl font-bold mb-6">More from {phone.brand}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedPhones.map((p, index) => (
                  <PhoneCard key={p.id} phone={p} index={index} />
                ))}
              </div>
            </section>
          )}
        </div>
      </Layout>
    </>
  );
};

export default PhoneDetail;
