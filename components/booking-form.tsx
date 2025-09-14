"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, User, CreditCard } from "lucide-react"

interface Movie {
  id: string
  title: string
  poster: string
  genre: string
  duration: string
  rating: number
  releaseDate: string
  synopsis: string
  showtimes: string[]
}

interface Seat {
  id: string
  row: string
  number: number
  status: "available" | "occupied" | "selected"
  price: number
}

interface BookingFormProps {
  movie: Movie
  showtime: string
  selectedSeats: Seat[]
  onClose: () => void
}

interface BookingData {
  firstName: string
  lastName: string
  email: string
  phone: string
  cardNumber: string
  expiryDate: string
  cvv: string
}

export function BookingForm({ movie, showtime, selectedSeats, onClose }: BookingFormProps) {
  const [bookingData, setBookingData] = useState<BookingData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isConfirmed, setIsConfirmed] = useState(false)

  const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.price, 0)
  const bookingFee = 2
  const finalTotal = totalPrice + bookingFee

  const handleInputChange = (field: keyof BookingData, value: string) => {
    setBookingData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulation d'une requête de réservation
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsConfirmed(true)
  }

  const isFormValid = () => {
    return Object.values(bookingData).every((value) => value.trim() !== "")
  }

  if (isConfirmed) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="p-8 text-center">
          <div className="mb-6">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-600 mb-2">Réservation confirmée !</h2>
            <p className="text-muted-foreground">Votre réservation a été enregistrée avec succès</p>
          </div>

          <div className="bg-muted rounded-lg p-6 mb-6 text-left">
            <h3 className="font-semibold mb-4">Détails de votre réservation</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Film:</span>
                <span className="font-medium">{movie.title}</span>
              </div>
              <div className="flex justify-between">
                <span>Séance:</span>
                <span className="font-medium">Aujourd'hui {showtime}</span>
              </div>
              <div className="flex justify-between">
                <span>Sièges:</span>
                <span className="font-medium">{selectedSeats.map((seat) => seat.id).join(", ")}</span>
              </div>
              <div className="flex justify-between">
                <span>Client:</span>
                <span className="font-medium">
                  {bookingData.firstName} {bookingData.lastName}
                </span>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between font-semibold">
                <span>Total payé:</span>
                <span>{finalTotal}€</span>
              </div>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mb-6">
            Un email de confirmation a été envoyé à {bookingData.email}
          </p>

          <div className="bg-muted/50 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <span>Réservation sécurisée par</span>
              <div className="flex items-center gap-1">
                <div className="w-4 h-4 bg-primary rounded-sm"></div>
                <span className="font-medium text-primary">ChattyPixel</span>
              </div>
            </div>
          </div>

          <Button onClick={onClose} size="lg">
            Retour à l'accueil
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {/* Résumé de la commande */}
      <Card>
        <CardHeader>
          <CardTitle>Résumé de votre commande</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <img
              src={movie.poster || "/placeholder.svg"}
              alt={movie.title}
              className="w-20 h-28 object-cover rounded"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-balance">{movie.title}</h3>
              <p className="text-sm text-muted-foreground">{movie.genre}</p>
              <p className="text-sm text-muted-foreground">Aujourd'hui {showtime}</p>
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <h4 className="font-medium">Sièges sélectionnés</h4>
            <div className="flex flex-wrap gap-2">
              {selectedSeats.map((seat) => (
                <Badge key={seat.id} variant="outline">
                  {seat.id} - {seat.price}€
                </Badge>
              ))}
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>
                Sous-total ({selectedSeats.length} place{selectedSeats.length > 1 ? "s" : ""})
              </span>
              <span>{totalPrice}€</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Frais de réservation</span>
              <span>{bookingFee}€</span>
            </div>
            <Separator />
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span className="text-primary">{finalTotal}€</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Formulaire de réservation */}
      <Card>
        <CardHeader>
          <CardTitle>Informations de réservation</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Informations personnelles */}
            <div className="space-y-4">
              <h4 className="font-medium flex items-center gap-2">
                <User className="w-4 h-4" />
                Informations personnelles
              </h4>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Prénom</Label>
                  <Input
                    id="firstName"
                    value={bookingData.firstName}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Nom</Label>
                  <Input
                    id="lastName"
                    value={bookingData.lastName}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={bookingData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Téléphone</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={bookingData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  required
                />
              </div>
            </div>

            <Separator />

            {/* Informations de paiement */}
            <div className="space-y-4">
              <h4 className="font-medium flex items-center gap-2">
                <CreditCard className="w-4 h-4" />
                Informations de paiement
              </h4>

              <div className="space-y-2">
                <Label htmlFor="cardNumber">Numéro de carte</Label>
                <Input
                  id="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  value={bookingData.cardNumber}
                  onChange={(e) => handleInputChange("cardNumber", e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiryDate">Date d'expiration</Label>
                  <Input
                    id="expiryDate"
                    placeholder="MM/AA"
                    value={bookingData.expiryDate}
                    onChange={(e) => handleInputChange("expiryDate", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    placeholder="123"
                    value={bookingData.cvv}
                    onChange={(e) => handleInputChange("cvv", e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full" size="lg" disabled={!isFormValid() || isSubmitting}>
              {isSubmitting ? "Traitement en cours..." : `Confirmer et payer ${finalTotal}€`}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
