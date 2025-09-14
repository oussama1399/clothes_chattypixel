"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, ShoppingBag, Menu, X, User } from "lucide-react"
import Image from "next/image"

export function FashionHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [cartCount] = useState(3)

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Image src="/images/chattypixel-logo.png" alt="ChattyPixel" width={32} height={32} className="rounded" />
            <span className="text-xl font-bold text-primary">ChattyPixel Fashion</span>
          </div>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-foreground hover:text-primary transition-colors">
              Femmes
            </a>
            <a href="#" className="text-foreground hover:text-primary transition-colors">
              Hommes
            </a>
            <a href="#" className="text-foreground hover:text-primary transition-colors">
              Accessoires
            </a>
            <a href="#" className="text-foreground hover:text-primary transition-colors">
              Nouveautés
            </a>
            <a href="#" className="text-foreground hover:text-primary transition-colors">
              Soldes
            </a>
          </nav>

          {/* Search & Actions */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2">
              <Input type="search" placeholder="Rechercher..." className="w-64" />
              <Button size="icon" variant="ghost">
                <Search className="h-4 w-4" />
              </Button>
            </div>

            <Button size="icon" variant="ghost">
              <User className="h-4 w-4" />
            </Button>

            <Button size="icon" variant="ghost" className="relative">
              <ShoppingBag className="h-4 w-4" />
              {cartCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
                  {cartCount}
                </Badge>
              )}
            </Button>

            {/* Mobile Menu Button */}
            <Button size="icon" variant="ghost" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-4">
              <Input type="search" placeholder="Rechercher..." className="mb-4" />
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                Femmes
              </a>
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                Hommes
              </a>
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                Accessoires
              </a>
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                Nouveautés
              </a>
              <a href="#" className="text-foreground hover:text-primary transition-colors">
                Soldes
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
