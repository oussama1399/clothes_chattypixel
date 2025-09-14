"use client"

import { useState } from "react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Star, Calendar } from "lucide-react"
import { MovieBooking } from "@/components/movie-booking"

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

const movies: Movie[] = [
  {
    id: "1",
    title: "Dune: Part Two",
    poster: "/dune-part-two-poster.png",
    genre: "Science-Fiction",
    duration: "166 min",
    rating: 8.8,
    releaseDate: "2024-02-28",
    synopsis: "Paul Atreides s'unit aux Fremen dans sa quête de vengeance contre ceux qui ont détruit sa famille.",
    showtimes: ["14:00", "17:30", "21:00"],
  },
  {
    id: "2",
    title: "Oppenheimer",
    poster: "/oppenheimer-inspired-poster.png",
    genre: "Biographie",
    duration: "180 min",
    rating: 8.4,
    releaseDate: "2023-07-21",
    synopsis: "L'histoire de J. Robert Oppenheimer et son rôle dans le développement de la bombe atomique.",
    showtimes: ["13:30", "17:00", "20:30"],
  },
  {
    id: "3",
    title: "Spider-Man: Across the Spider-Verse",
    poster: "/spider-verse-poster.png",
    genre: "Animation",
    duration: "140 min",
    rating: 8.7,
    releaseDate: "2023-06-02",
    synopsis: "Miles Morales traverse le multivers pour sauver Gwen Stacy et affronter une menace universelle.",
    showtimes: ["15:00", "18:00", "20:45"],
  },
  {
    id: "4",
    title: "The Batman",
    poster: "/the-batman-movie-poster-dark-knight.jpg",
    genre: "Action",
    duration: "176 min",
    rating: 7.8,
    releaseDate: "2022-03-04",
    synopsis: "Batman enquête sur une série de meurtres qui révèlent la corruption de Gotham City.",
    showtimes: ["16:30", "19:45", "22:30"],
  },
  {
    id: "5",
    title: "Top Gun: Maverick",
    poster: "/top-gun-maverick-movie-poster.jpg",
    genre: "Action",
    duration: "131 min",
    rating: 8.3,
    releaseDate: "2022-05-27",
    synopsis: "Maverick forme une nouvelle génération de pilotes pour une mission dangereuse.",
    showtimes: ["14:30", "17:15", "20:00"],
  },
  {
    id: "6",
    title: "Avatar: The Way of Water",
    poster: "/avatar-the-way-of-water-movie-poster.jpg",
    genre: "Science-Fiction",
    duration: "192 min",
    rating: 7.6,
    releaseDate: "2022-12-16",
    synopsis: "Jake Sully et sa famille explorent les océans de Pandora face à une nouvelle menace.",
    showtimes: ["13:00", "16:45", "20:30"],
  },
]

export function MovieGallery() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null)

  const handleBooking = (movie: Movie) => {
    setSelectedMovie(movie)
  }

  const handleCloseBooking = () => {
    setSelectedMovie(null)
  }

  if (selectedMovie) {
    return <MovieBooking movie={selectedMovie} onClose={handleCloseBooking} />
  }

  return (
    <section id="films" className="py-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4">Films à l'affiche</h2>
        <p className="text-muted-foreground">Découvrez notre sélection de films actuellement en salle</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <Card key={movie.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-[3/4] relative overflow-hidden">
              <img
                src={movie.poster || "/placeholder.svg"}
                alt={`Affiche de ${movie.title}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2">
                <Badge variant="secondary" className="bg-black/70 text-white">
                  <Star className="w-3 h-3 mr-1 fill-yellow-400 text-yellow-400" />
                  {movie.rating}
                </Badge>
              </div>
            </div>

            <CardContent className="p-4">
              <h3 className="font-bold text-lg mb-2 text-balance">{movie.title}</h3>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {movie.duration}
                </span>
                <Badge variant="outline" className="text-xs">
                  {movie.genre}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground text-pretty line-clamp-3 mb-4">{movie.synopsis}</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                <Calendar className="w-3 h-3" />
                <span>Séances: {movie.showtimes.join(", ")}</span>
              </div>
            </CardContent>

            <CardFooter className="p-4 pt-0">
              <Button onClick={() => handleBooking(movie)} className="w-full">
                Réserver des places
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  )
}
