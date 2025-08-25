import Category from "../components/Category";
import Footer from "../components/Footer";
import HeroSlider from "../components/HeroSlider";
import TopDestination from "../components/TopDestination";

import Navbar from "../components/Navbar";

export default  function DashboardPage() {
  return (
    <div className="container mx-auto bg-gradient-to-br from-purple-100 via-gray-100 to-blue-100 ">
    <Navbar />
     <HeroSlider />
     <Category />
     <TopDestination />
     <Footer />
    </div>
  );
}
