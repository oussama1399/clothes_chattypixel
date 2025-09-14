"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"

const featuredProducts = [
  {
    id: 1,
    name: "Collection Automne",
    description: "Découvrez les dernières tendances pour la saison",
    image: "/women-cashmere-sweater-beige-luxury.jpg",
    badge: "Nouveau",
  },
  {
    id: 2,
    name: "Essentiels Homme",
    description: "Les basiques indispensables du dressing masculin",
    image: "/men-blazer-jacket-formal-navy.jpg",
    badge: "Bestseller",
  },
  {
    id: 3,
    name: "Accessoires Premium",
    description: "Sublimez vos tenues avec nos accessoires de luxe",
    image: "/leather-handbag-brown-luxury.jpg",
    badge: "Exclusif",
  },
]

export function FeaturedProducts() {
  return (
    <section className="py-16 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Collections Phares</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explorez nos collections soigneusement sélectionnées pour chaque occasion
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProducts.map((collection) => (
            <Card key={collection.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src={collection.image || "/placeholder.svg"}
                  alt={collection.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                <Badge className="absolute top-4 left-4 bg-secondary text-secondary-foreground">
                  {collection.badge}
                </Badge>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-xl font-bold mb-2">{collection.name}</h3>
                  <p className="text-sm opacity-90 mb-4">{collection.description}</p>

                  <Button variant="secondary" size="sm" className="group-hover:translate-x-1 transition-transform">
                    Découvrir
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
