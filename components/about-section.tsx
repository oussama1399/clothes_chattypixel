import { Card } from "@/components/ui/card"
import { Truck, Shield, Heart, Award } from "lucide-react"
import Image from "next/image"

const features = [
  {
    icon: Truck,
    title: "Livraison Gratuite",
    description: "Livraison gratuite dès 100€ d'achat partout en France",
  },
  {
    icon: Shield,
    title: "Paiement Sécurisé",
    description: "Vos transactions sont protégées par un cryptage SSL",
  },
  {
    icon: Heart,
    title: "Service Client",
    description: "Une équipe dédiée pour vous accompagner 7j/7",
  },
  {
    icon: Award,
    title: "Qualité Premium",
    description: "Sélection rigoureuse de matériaux de haute qualité",
  },
]

export function AboutSection() {
  return (
    <section className="py-16 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Image src="/images/chattypixel-logo.png" alt="ChattyPixel" width={40} height={40} className="rounded" />
              <h2 className="text-3xl md:text-4xl font-bold">L'Histoire ChattyPixel</h2>
            </div>

            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Depuis notre création, ChattyPixel Fashion s'engage à démocratiser la mode de qualité. Notre mission est
              de vous offrir des vêtements tendance, confortables et durables, tout en respectant nos valeurs d'éthique
              et de responsabilité environnementale.
            </p>

            <p className="text-muted-foreground mb-8 leading-relaxed">
              Chaque pièce de notre collection est soigneusement sélectionnée par notre équipe de stylistes passionnés,
              garantissant un style unique qui vous ressemble.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                    <feature.icon className="h-5 w-5 text-secondary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm mb-1">{feature.title}</h3>
                    <p className="text-xs text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <Card className="overflow-hidden">
              <img
                src="/modern-fashion-store-interior-with-clothing-displa.jpg"
                alt="ChattyPixel Fashion Store"
                className="w-full h-96 object-cover"
              />
            </Card>

            <div className="absolute -bottom-6 -left-6 bg-secondary text-secondary-foreground p-4 rounded-lg shadow-lg">
              <div className="text-2xl font-bold">2024</div>
              <div className="text-sm">Année de création</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
