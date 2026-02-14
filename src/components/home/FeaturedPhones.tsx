import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import PhoneCard from "@/components/phones/PhoneCard";
import { getFeaturedPhones } from "@/data/phones";

const FeaturedPhones = () => {
  const featuredPhones = getFeaturedPhones();

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">Featured Phones</h2>
            <p className="text-muted-foreground mt-2">Handpicked devices for every need</p>
          </div>
          <Link to="/phones">
            <Button variant="outline" className="group">
              View All
              <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredPhones.map((phone, index) => (
            <PhoneCard key={phone.id} phone={phone} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedPhones;
