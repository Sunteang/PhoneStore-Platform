import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import Hero from "@/components/home/Hero";
import FeaturedPhones from "@/components/home/FeaturedPhones";
import BrandShowcase from "@/components/home/BrandShowcase";
import CategoryGrid from "@/components/home/CategoryGrid";
import WhyChooseUs from "@/components/home/WhyChooseUs";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>SunteangPhone - Premium Smartphones at Best Prices</title>
        <meta
          name="description"
          content="Discover premium smartphones from Apple, Samsung, Google, and more. Genuine products, competitive prices, and excellent customer service."
        />
      </Helmet>
      <Layout>
        <Hero />
        <FeaturedPhones />
        <BrandShowcase />
        <CategoryGrid />
        <WhyChooseUs />
      </Layout>
    </>
  );
};

export default Index;
