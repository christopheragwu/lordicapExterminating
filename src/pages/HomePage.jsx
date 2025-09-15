import Hero from "../components/home/HeroSection";
import WhyChooseUs from "../components/home/WhyChooseUs";
import ServicesOverview from "../components/home/ServicesOverview";
import OurApproach from "../components/home/OurApproach";
import FAQ from "../components/home/Faq";
import CustomerReviews from "../components/home/CustomerReviews";

const HomePage = () => {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <WhyChooseUs />
      <OurApproach />
      <CustomerReviews />
      <FAQ />
    </>
  );
};

export default HomePage;
