import { Button } from "@/components/ui/button"
import Categories from "@/components/ui/categories"
import FeaturedPizzas from "@/components/ui/featured-pizzas"
import HeroSection from "@/components/ui/hero-section"
import HowItWorks from "@/components/ui/how-it-works"
import WhyChooseUs from "@/components/ui/why-choose-us"

export default function Page() {
  return (
   <div>
     <HeroSection />
     <FeaturedPizzas />
      <Categories />
       <WhyChooseUs />
       <HowItWorks />
   </div>
  )
}
