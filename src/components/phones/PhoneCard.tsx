import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Phone } from "@/types/phone";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

interface PhoneCardProps {
  phone: Phone;
  index?: number;
}

const PhoneCard = ({ phone, index = 0 }: PhoneCardProps) => {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useCart();
  const inWishlist = isInWishlist(phone.id);

  const discount = phone.originalPrice
    ? Math.round(((phone.originalPrice - phone.price) / phone.originalPrice) * 100)
    : 0;

  const conditionColors = {
    new: "bg-accent text-accent-foreground",
    "like-new": "bg-primary/20 text-primary",
    good: "bg-muted text-muted-foreground",
    fair: "bg-secondary text-secondary-foreground",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative bg-card rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden"
    >
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
        <Badge className={cn("text-xs font-medium", conditionColors[phone.condition])}>
          {phone.condition === "like-new" ? "Like New" : phone.condition.charAt(0).toUpperCase() + phone.condition.slice(1)}
        </Badge>
        {discount > 0 && (
          <Badge className="bg-destructive text-destructive-foreground text-xs">
            -{discount}%
          </Badge>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        onClick={() => (inWishlist ? removeFromWishlist(phone.id) : addToWishlist(phone))}
        className={cn(
          "absolute top-3 right-3 z-10 h-9 w-9 flex items-center justify-center rounded-full transition-smooth",
          inWishlist
            ? "bg-primary text-primary-foreground shadow-button"
            : "bg-background/80 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground"
        )}
      >
        <Heart className={cn("h-4 w-4", inWishlist && "fill-current")} />
      </button>

      {/* Image */}
      <Link to={`/phones/${phone.id}`} className="block aspect-square overflow-hidden bg-muted">
        <img
          src={phone.image}
          alt={phone.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </Link>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground font-medium">{phone.brand}</p>
          <Link to={`/phones/${phone.id}`}>
            <h3 className="font-semibold text-foreground hover:text-primary transition-smooth line-clamp-1">
              {phone.name}
            </h3>
          </Link>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-primary text-primary" />
            <span className="text-sm font-medium">{phone.rating}</span>
          </div>
          <span className="text-xs text-muted-foreground">({phone.reviews} reviews)</span>
        </div>

        {/* Price & Actions */}
        <div className="flex items-center justify-between pt-2">
          <div className="space-y-0.5">
            <p className="text-lg font-bold text-foreground">${phone.price}</p>
            {phone.originalPrice && (
              <p className="text-sm text-muted-foreground line-through">
                ${phone.originalPrice}
              </p>
            )}
          </div>
          <Button
            size="sm"
            onClick={() => addToCart(phone)}
            disabled={phone.stock === 0}
            className="rounded-xl"
          >
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </div>

        {/* Stock */}
        {phone.stock <= 5 && phone.stock > 0 && (
          <p className="text-xs text-destructive font-medium">
            Only {phone.stock} left in stock!
          </p>
        )}
        {phone.stock === 0 && (
          <p className="text-xs text-muted-foreground font-medium">Out of stock</p>
        )}
      </div>
    </motion.div>
  );
};

export default PhoneCard;
