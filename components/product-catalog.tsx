"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, ShoppingBag, Star } from "lucide-react"

interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  image: string
  category: string
  rating: number
  isNew?: boolean
  isSale?: boolean
}

const products: Product[] = [
  {
    id: 1,
    name: "Robe Élégante Noire",
    price: 89.99,
    originalPrice: 129.99,
    image: "/elegant-black-dress-fashion.jpg",
    category: "Femmes",
    rating: 4.8,
    isSale: true,
  },
  {
    id: 2,
    name: "Chemise Casual Homme",
    price: 59.99,
    image: "/casual-men-shirt-blue.jpg",
    category: "Hommes",
    rating: 4.6,
    isNew: true,
  },
  {
    id: 3,
    name: "Sac à Main Cuir",
    price: 149.99,
    image: "/leather-handbag-brown-luxury.jpg",
    category: "Accessoires",
    rating: 4.9,
  },
  {
    id: 4,
    name: "Jean Slim Femme",
    price: 79.99,
    originalPrice: 99.99,
    image: "/women-slim-jeans-denim.jpg",
    category: "Femmes",
    rating: 4.7,
    isSale: true,
  },
  {
    id: 5,
    name: "Veste Blazer Homme",
    price: 199.99,
    image: "/men-blazer-jacket-formal-navy.jpg",
    category: "Hommes",
    rating: 4.8,
    isNew: true,
  },
  {
    id: 6,
    name: "Sneakers Tendance",
    price: 119.99,
    image: "/trendy-sneakers-white-fashion.jpg",
    category: "Accessoires",
    rating: 4.5,
  },
  {
    id: 7,
    name: "Pull Cachemire Femme",
    price: 159.99,
    image: "/women-cashmere-sweater-beige-luxury.jpg",
    category: "Femmes",
    rating: 4.9,
    isNew: true,
  },
  {
    id: 8,
    name: "Pantalon Chino Homme",
    price: 69.99,
    originalPrice: 89.99,
    image: "/men-chino-pants-khaki-casual.jpg",
    category: "Hommes",
    rating: 4.4,
    isSale: true,
  },
]

export function ProductCatalog() {
  const [selectedCategory, setSelectedCategory] = useState("Tous")
  const [favorites, setFavorites] = useState<number[]>([])

  const categories = ["Tous", "Femmes", "Hommes", "Accessoires"]

  const filteredProducts =
    selectedCategory === "Tous" ? products : products.filter((product) => product.category === selectedCategory)

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Notre Collection</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez notre sélection de vêtements et accessoires tendance, soigneusement choisis pour votre style
            unique.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className="px-6"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="group overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {product.isNew && <Badge className="bg-secondary text-secondary-foreground">Nouveau</Badge>}
                  {product.isSale && <Badge className="bg-destructive text-destructive-foreground">Solde</Badge>}
                </div>

                {/* Favorite Button */}
                <Button
                  size="icon"
                  variant="ghost"
                  className="absolute top-3 right-3 bg-background/80 hover:bg-background"
                  onClick={() => toggleFavorite(product.id)}
                >
                  <Heart
                    className={`h-4 w-4 ${
                      favorites.includes(product.id) ? "fill-red-500 text-red-500" : "text-muted-foreground"
                    }`}
                  />
                </Button>

                <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90" size="sm">
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Ajouter au panier
                  </Button>
                </div>
              </div>

              <CardContent className="p-4">
                <div className="flex items-center gap-1 mb-2">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm text-foreground font-medium">{product.rating}</span>
                </div>

                <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.name}</h3>

                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-primary">{product.price.toFixed(2)} €</span>
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      {product.originalPrice.toFixed(2)} €
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Voir plus de produits
          </Button>
        </div>
      </div>
    </section>
  )
}
