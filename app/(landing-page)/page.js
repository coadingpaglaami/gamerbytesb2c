import CTA from "@/components/User/LandingPage/CTA";
import CustomerReviews from "@/components/User/LandingPage/CustomerReviews";
import Featured from "@/components/User/LandingPage/Featured";
import GamingCategories from "@/components/User/LandingPage/GamingCategories";
import HeroSection from "@/components/User/LandingPage/Hero";
import LimitedDeals from "@/components/User/LandingPage/LimitedDeals";

export default function Home() {
  return (
    <>
      <HeroSection />
      <GamingCategories />
      <LimitedDeals />
      <Featured />
      <CTA />
      <CustomerReviews />
    </>
  );
}