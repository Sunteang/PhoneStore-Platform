import { motion } from "framer-motion";
import { Shield, Truck, Headphones, RefreshCw, CreditCard, Award } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "100% Genuine",
    description: "All products are authentic with official warranty",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Free delivery within Phnom Penh, 2-3 days nationwide",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our team is always here to help you",
  },
  {
    icon: RefreshCw,
    title: "Easy Returns",
    description: "7-day return policy for your peace of mind",
  },
  {
    icon: CreditCard,
    title: "Secure Payment",
    description: "Cash on delivery or secure online payment",
  },
  {
    icon: Award,
    title: "Best Prices",
    description: "Competitive prices and exclusive deals",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold">Why Choose Us?</h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            We're committed to providing the best shopping experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group bg-card rounded-2xl border border-border p-6 shadow-card hover:shadow-card-hover transition-all duration-300"
            >
              <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-smooth">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
