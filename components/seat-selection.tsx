"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface Seat {
  id: string
  row: string
  number: number
  status: "available" | "occupied" | "selected"
  price: number
}

interface SeatSelectionProps {
  movieTitle: string
  showtime: string
  onSeatsSelected: (seats: Seat[]) => void
  selectedSeats: Seat[]
}

// Génération du plan de salle
const generateSeats = (): Seat[] => {
  const seats: Seat[] = []
  const rows = ["A", "B", "C", "D", "E", "F", "G", "H"]
  const seatsPerRow = 12
  const standardPrice = 12
  const premiumPrice = 15

  rows.forEach((row, rowIndex) => {
    for (let seatNumber = 1; seatNumber <= seatsPerRow; seatNumber++) {
      // Quelques sièges occupés pour le réalisme
      const isOccupied = Math.random() < 0.15
      // Les rangées E, F, G sont premium
      const isPremium = ["E", "F", "G"].includes(row)

      seats.push({
        id: `${row}${seatNumber}`,
        row,
        number: seatNumber,
        status: isOccupied ? "occupied" : "available",
        price: isPremium ? premiumPrice : standardPrice,
      })
    }
  })

  return seats
}

export function SeatSelection({ movieTitle, showtime, onSeatsSelected, selectedSeats }: SeatSelectionProps) {
  const [seats, setSeats] = useState<Seat[]>(generateSeats())

  const handleSeatClick = (seatId: string) => {
    const updatedSeats = seats.map((seat) => {
      if (seat.id === seatId && seat.status !== "occupied") {
        const newStatus = seat.status === "selected" ? "available" : "selected"
        return { ...seat, status: newStatus }
      }
      return seat
    })

    setSeats(updatedSeats)
    const newSelectedSeats = updatedSeats.filter((seat) => seat.status === "selected")
    onSeatsSelected(newSelectedSeats)
  }

  const getSeatIcon = (status: Seat["status"]) => {
    switch (status) {
      case "available":
        return "🪑"
      case "occupied":
        return "❌"
      case "selected":
        return "✅"
      default:
        return "🪑"
    }
  }

  const getSeatClassName = (status: Seat["status"]) => {
    switch (status) {
      case "available":
        return "bg-muted hover:bg-accent cursor-pointer border-2 border-transparent hover:border-primary"
      case "occupied":
        return "bg-destructive cursor-not-allowed opacity-50"
      case "selected":
        return "bg-primary text-primary-foreground cursor-pointer border-2 border-primary"
      default:
        return "bg-muted"
    }
  }

  const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.price, 0)

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold mb-2">{movieTitle}</h3>
        <p className="text-muted-foreground">Séance de {showtime}</p>
      </div>

      {/* Légende */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Légende</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4 justify-center">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-muted rounded border-2 border-transparent"></div>
              <span className="text-sm">Disponible</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-primary rounded border-2 border-primary"></div>
              <span className="text-sm">Sélectionné</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-destructive rounded opacity-50"></div>
              <span className="text-sm">Occupé</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Écran */}
      <div className="text-center">
        <div className="bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20 rounded-lg py-3 mb-8">
          <p className="text-sm font-medium">ÉCRAN</p>
        </div>
      </div>

      {/* Plan de salle */}
      <div className="bg-card rounded-lg p-6">
        <div className="grid gap-2">
          {["A", "B", "C", "D", "E", "F", "G", "H"].map((row) => (
            <div key={row} className="flex items-center gap-2">
              <div className="w-8 text-center font-medium text-sm">{row}</div>
              <div className="flex gap-1">
                {seats
                  .filter((seat) => seat.row === row)
                  .map((seat) => (
                    <button
                      key={seat.id}
                      onClick={() => handleSeatClick(seat.id)}
                      disabled={seat.status === "occupied"}
                      className={cn(
                        "w-8 h-8 rounded text-xs font-medium transition-all duration-200 flex items-center justify-center",
                        getSeatClassName(seat.status),
                      )}
                      title={`Siège ${seat.id} - ${seat.price}€`}
                    >
                      {seat.number}
                    </button>
                  ))}
              </div>
              {["E", "F", "G"].includes(row) && (
                <Badge variant="secondary" className="ml-2 text-xs">
                  Premium
                </Badge>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Résumé de la sélection */}
      {selectedSeats.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Sièges sélectionnés</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex flex-wrap gap-2">
                {selectedSeats.map((seat) => (
                  <Badge key={seat.id} variant="outline">
                    {seat.id} - {seat.price}€
                  </Badge>
                ))}
              </div>
              <div className="flex justify-between items-center pt-2 border-t">
                <span className="font-medium">Total:</span>
                <span className="text-xl font-bold text-primary">{totalPrice}€</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
