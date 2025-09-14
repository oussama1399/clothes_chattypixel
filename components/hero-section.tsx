import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-card to-background py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
            Mode & Style
            <span className="text-secondary block">par ChattyPixel</span>
          </h1>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto mb-8">
            Découvrez notre collection exclusive de vêtements tendance pour hommes et femmes. Style, qualité et élégance
            réunis.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              Découvrir la collection
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
              Nouveautés
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
