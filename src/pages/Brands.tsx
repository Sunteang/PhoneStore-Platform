import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import PhoneCard from "@/components/phones/PhoneCard";
import { brands, phones } from "@/data/phones";
import { LogoImage } from "@/components/LogoImage";

const Brands = () => {
  return (
    <>
      <Helmet>
        <title>Shop by Brand - SunteangPhone</title>
        <meta name="description" content="Browse smartphones by brand. Apple, Samsung, Google, Xiaomi, OnePlus, OPPO and more." />
      </Helmet>
      <Layout>
        <div className="container py-8 md:py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Shop by Brand</h1>
            <p className="text-muted-foreground">Choose your favorite manufacturer</p>
          </motion.div>

          {/* Brand Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
            {brands.map((brand, index) => (
              <motion.div
                key={brand.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Link
                  to={`/phones?brand=${brand.name.toLowerCase()}`}
                  className="group block bg-card rounded-2xl border border-border p-6 text-center shadow-card hover:shadow-card-hover hover:border-primary/30 transition-all duration-300"
                >
                  <div className="mb-3 flex justify-center">
                    <LogoImage
                      logo={brand.logo}
                      name={brand.name}
                      size={48}
                    />
                  </div>
                  <h3 className="font-semibold group-hover:text-primary transition-smooth">
                    {brand.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {phones.filter(p => p.brand.toLowerCase() === brand.name.toLowerCase()).length} phones
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Phones by brand sections */}
          {brands.map((brand) => {
            const brandPhones = phones.filter(p => p.brand.toLowerCase() === brand.name.toLowerCase());
            if (brandPhones.length === 0) return null;
            return (
              <motion.section
                key={brand.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-12"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <LogoImage
                      logo={brand.logo}
                      name={brand.name}
                      size={32}
                    />
                    {brand.name}
                  </h2>
                  <Link
                    to={`/phones?brand=${brand.name.toLowerCase()}`}
                    className="text-sm text-primary hover:underline"
                  >
                    View all →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {brandPhones.map((phone, index) => (
                    <PhoneCard key={phone.id} phone={phone} index={index} />
                  ))}
                </div>
              </motion.section>
            );
          })}
        </div>
      </Layout>
    </>
  );
};

export default Brands;
