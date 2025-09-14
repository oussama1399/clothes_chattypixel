import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">🎬</span>
          </div>
          <h1 className="text-2xl font-bold">CinémaApp</h1>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <a href="#films" className="text-foreground hover:text-primary transition-colors">
            Films
          </a>
          <a href="#horaires" className="text-foreground hover:text-primary transition-colors">
            Horaires
          </a>
          <a href="#contact" className="text-foreground hover:text-primary transition-colors">
            Contact
          </a>
        </nav>
        <Button variant="outline" className="md:hidden bg-transparent">
          Menu
        </Button>
      </div>
    </header>
  )
}
