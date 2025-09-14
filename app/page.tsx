import { ProductCatalog } from "@/components/product-catalog"
import { FashionHeader } from "@/components/fashion-header"
import { FashionFooter } from "@/components/fashion-footer"
import { HeroSection } from "@/components/hero-section"
import { ShoppingCart } from "@/components/shopping-cart"
import { FeaturedProducts } from "@/components/featured-products"
import { Testimonials } from "@/components/testimonials"
import { AboutSection } from "@/components/about-section"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <FashionHeader />
      <main>
        <HeroSection />
        <FeaturedProducts />
        <ProductCatalog />
        <AboutSection />
        <Testimonials />
      </main>
      <FashionFooter />
      <ShoppingCart />
    </div>
  )
}
