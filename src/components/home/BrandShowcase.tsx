import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { brands } from "@/data/phones";
import { LogoImage } from "@/components/LogoImage";

const BrandShowcase = () => {
  return (
    <section className="py-16 md:py-20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold">Shop by Brand</h2>
          <p className="text-muted-foreground mt-2">Find your favorite manufacturer</p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {brands.map((brand, index) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Link
                to={`/phones?brand=${brand.id}`}
                className="group block bg-card rounded-2xl border border-border p-6 text-center shadow-card hover:shadow-card-hover hover:border-primary/30 transition-all duration-300"
              >
                <div className="mb-3 flex justify-center">
                  <LogoImage
                    logo={brand.logo}
                    name={brand.name}
                    size={56}
                  />
                </div>
                <h3 className="font-semibold group-hover:text-primary transition-smooth">
                  {brand.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {brand.count} phones
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandShowcase;
