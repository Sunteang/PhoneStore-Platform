import { useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Percent } from "lucide-react";
import Layout from "@/components/layout/Layout";
import PhoneCard from "@/components/phones/PhoneCard";
import { phones } from "@/data/phones";

const Deals = () => {
  const dealPhones = useMemo(() => {
    return phones.filter((phone) => phone.originalPrice && phone.originalPrice > phone.price);
  }, []);

  return (
    <>
      <Helmet>
        <title>Deals & Discounts - SunteangPhone</title>
        <meta name="description" content="Save big on premium smartphones. Browse our best deals and discounts on top brands." />
      </Helmet>
      <Layout>
        <div className="container py-8 md:py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-destructive/10">
                <Percent className="h-5 w-5 text-destructive" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold">Deals & Discounts</h1>
            </div>
            <p className="text-muted-foreground">
              {dealPhones.length} phones on sale — grab them before they're gone!
            </p>
          </motion.div>

          {dealPhones.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {dealPhones.map((phone, index) => (
                <PhoneCard key={phone.id} phone={phone} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">No deals available right now. Check back soon!</p>
            </div>
          )}
        </div>
      </Layout>
    </>
  );
};

export default Deals;
