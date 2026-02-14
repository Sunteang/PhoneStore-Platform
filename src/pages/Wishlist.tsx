import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Heart, ArrowRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import PhoneCard from "@/components/phones/PhoneCard";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";

const Wishlist = () => {
  const { wishlistItems } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <>
        <Helmet>
          <title>Wishlist - SunteangPhone</title>
        </Helmet>
        <Layout>
          <div className="container py-16 md:py-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-md mx-auto text-center"
            >
              <div className="h-24 w-24 mx-auto mb-6 flex items-center justify-center rounded-full bg-muted">
                <Heart className="h-12 w-12 text-muted-foreground" />
              </div>
              <h1 className="text-2xl font-bold mb-2">Your wishlist is empty</h1>
              <p className="text-muted-foreground mb-6">
                Save phones you're interested in for later.
              </p>
              <Link to="/phones">
                <Button size="lg">
                  Browse Phones
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </Layout>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{`Wishlist (${wishlistItems.length}) - SunteangPhone`}</title>
      </Helmet>
      <Layout>
        <div className="container py-8 md:py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-2">My Wishlist</h1>
            <p className="text-muted-foreground mb-8">
              {wishlistItems.length} items saved
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {wishlistItems.map((item, index) => (
                <PhoneCard key={item.phone.id} phone={item.phone} index={index} />
              ))}
            </div>
          </motion.div>
        </div>
      </Layout>
    </>
  );
};

export default Wishlist;
