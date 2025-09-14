"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Clock, Star, Calendar } from "lucide-react"
import { SeatSelection } from "@/components/seat-selection"
import { BookingForm } from "@/components/booking-form"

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

interface MovieBookingProps {
  movie: Movie
  onClose: () => void
}

export function MovieBooking({ movie, onClose }: MovieBookingProps) {
  const [selectedShowtime, setSelectedShowtime] = useState<string>("")
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([])
  const [currentStep, setCurrentStep] = useState<"showtime" | "seats" | "booking">("showtime")

  const handleShowtimeSelect = (showtime: string) => {
    setSelectedShowtime(showtime)
    setCurrentStep("seats")
  }

  const handleSeatsSelected = (seats: Seat[]) => {
    setSelectedSeats(seats)
  }

  const handleProceedToBooking = () => {
    if (selectedSeats.length > 0) {
      setCurrentStep("booking")
    }
  }

  const handleBackToSeats = () => {
    setCurrentStep("seats")
  }

  const handleBackToShowtime = () => {
    setCurrentStep("showtime")
    setSelectedSeats([])
  }

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center gap-4 mb-8">
      <div
        className={`flex items-center gap-2 ${currentStep === "showtime" ? "text-primary" : currentStep === "seats" || currentStep === "booking" ? "text-muted-foreground" : "text-muted-foreground"}`}
      >
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${currentStep === "showtime" ? "bg-primary text-primary-foreground" : "bg-muted"}`}
        >
          1
        </div>
        <span className="text-sm font-medium">Horaire</span>
      </div>
      <div className="w-8 h-px bg-border"></div>
      <div
        className={`flex items-center gap-2 ${currentStep === "seats" ? "text-primary" : currentStep === "booking" ? "text-muted-foreground" : "text-muted-foreground"}`}
      >
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${currentStep === "seats" ? "bg-primary text-primary-foreground" : currentStep === "booking" ? "bg-muted" : "bg-muted"}`}
        >
          2
        </div>
        <span className="text-sm font-medium">Sièges</span>
      </div>
      <div className="w-8 h-px bg-border"></div>
      <div
        className={`flex items-center gap-2 ${currentStep === "booking" ? "text-primary" : "text-muted-foreground"}`}
      >
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${currentStep === "booking" ? "bg-primary text-primary-foreground" : "bg-muted"}`}
        >
          3
        </div>
        <span className="text-sm font-medium">Réservation</span>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Button variant="ghost" onClick={onClose} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour aux films
          </Button>

          {renderStepIndicator()}
        </div>

        {currentStep === "showtime" && (
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="aspect-[3/4] relative overflow-hidden rounded-lg">
                <img
                  src={movie.poster || "/placeholder.svg"}
                  alt={`Affiche de ${movie.title}`}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4">
                <div>
                  <h1 className="text-3xl font-bold mb-2 text-balance">{movie.title}</h1>
                  <div className="flex items-center gap-4 text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {movie.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      {movie.rating}
                    </span>
                    <Badge variant="outline">{movie.genre}</Badge>
                  </div>
                </div>

                <p className="text-muted-foreground text-pretty leading-relaxed">{movie.synopsis}</p>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">Choisissez votre séance</h3>
                  <div className="grid gap-3">
                    {movie.showtimes.map((showtime) => (
                      <Button
                        key={showtime}
                        variant="outline"
                        size="lg"
                        onClick={() => handleShowtimeSelect(showtime)}
                        className="justify-start h-auto p-4"
                      >
                        <div className="flex items-center gap-3">
                          <Calendar className="w-5 h-5" />
                          <div className="text-left">
                            <div className="font-medium">Aujourd'hui {showtime}</div>
                            <div className="text-sm text-muted-foreground">Places disponibles</div>
                          </div>
                        </div>
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === "seats" && (
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <Button variant="ghost" onClick={handleBackToShowtime} className="mb-4">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Changer l'horaire
              </Button>
            </div>

            <SeatSelection
              movieTitle={movie.title}
              showtime={selectedShowtime}
              onSeatsSelected={handleSeatsSelected}
              selectedSeats={selectedSeats}
            />

            {selectedSeats.length > 0 && (
              <div className="mt-8 text-center">
                <Button size="lg" onClick={handleProceedToBooking} className="px-8">
                  Continuer vers la réservation
                </Button>
              </div>
            )}
          </div>
        )}

        {currentStep === "booking" && (
          <div className="max-w-2xl mx-auto">
            <div className="mb-6">
              <Button variant="ghost" onClick={handleBackToSeats} className="mb-4">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Modifier les sièges
              </Button>
            </div>

            <BookingForm movie={movie} showtime={selectedShowtime} selectedSeats={selectedSeats} onClose={onClose} />
          </div>
        )}
      </div>
    </div>
  )
}
