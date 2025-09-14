import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Marie Dubois",
    rating: 5,
    comment: "Qualité exceptionnelle et service client parfait. Je recommande vivement ChattyPixel Fashion !",
    product: "Robe Élégante Noire",
  },
  {
    id: 2,
    name: "Pierre Martin",
    rating: 5,
    comment: "Livraison rapide et produits conformes aux attentes. Très satisfait de mon achat.",
    product: "Veste Blazer Homme",
  },
  {
    id: 3,
    name: "Sophie Laurent",
    rating: 4,
    comment: "Belle collection et prix raisonnables. Le site est facile à utiliser.",
    product: "Sac à Main Cuir",
  },
]

export function Testimonials() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Avis Clients</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez ce que nos clients pensent de leurs achats
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < testimonial.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>

                <p className="text-muted-foreground mb-4 italic">"{testimonial.comment}"</p>

                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">Achat: {testimonial.product}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
