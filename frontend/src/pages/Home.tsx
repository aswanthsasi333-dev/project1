import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import CategorySection from "../components/home/CategorySection";
import ProductSection from "../components/home/ProductSection";
import Footer from "../components/layout/Footer";

const Home = () => {
  return (
    <div className="bg-gray-100">
      <Navbar />
      <Hero />
      <CategorySection />
      <ProductSection />
      <Footer />
    </div>
  );
};

export default Home;