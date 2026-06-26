import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedBrands from "@/components/TrustedBrands";
import Categories from "@/components/Categories";
import FeaturedProducts from "@/components/FeaturedProducts";
import WhyChooseUs from "@/components/WhyChooseUs";
import Services from "@/components/Services";
import ExclusiveOffers from "@/components/ExclusiveOffers";
import CustomerReviews from "@/components/CustomerReviews";
import StoreLocations from "@/components/StoreLocations";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Fixed top navigation bar */}
      <Navbar />
      
      {/* Landing page main sections */}
      <main className="flex-grow">
        <Hero />
        <TrustedBrands />
        <Categories />
        <FeaturedProducts />
        <WhyChooseUs />
        <Services />
        <ExclusiveOffers />
        <CustomerReviews />
        <StoreLocations />
        <ContactCTA />
      </main>

      {/* Corporate footer block */}
      <Footer />
    </div>
  );
}
