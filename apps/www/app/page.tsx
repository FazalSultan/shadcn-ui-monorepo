import Navbar from "./components/Navbar";
import HeroSlider from "./components/HeroSlider";
import Category from "./components/Category";
import TopDestination from "./components/TopDestination";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <div className="container mx-auto bg-gradient-to-br from-purple-100 via-gray-100 to-blue-100">
      <Navbar />
      <HeroSlider />
      <Category />
      <TopDestination />
      <Footer />
    </div>
  );
}
