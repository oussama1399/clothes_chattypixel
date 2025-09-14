import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-card border-t mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Informations du cinéma */}
          <div>
            <h3 className="font-bold text-lg mb-4">CinémaApp</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Votre cinéma en ligne pour découvrir et réserver les meilleurs films. Une expérience de réservation simple
              et moderne.
            </p>
            <div className="text-sm text-muted-foreground">
              <p>123 Rue du Cinéma</p>
              <p>75001 Paris, France</p>
              <p>Tél: 01 23 45 67 89</p>
            </div>
          </div>

          {/* Liens rapides */}
          <div>
            <h3 className="font-bold text-lg mb-4">Liens rapides</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#films" className="text-muted-foreground hover:text-primary transition-colors">
                  Films à l'affiche
                </a>
              </li>
              <li>
                <a href="#horaires" className="text-muted-foreground hover:text-primary transition-colors">
                  Horaires des séances
                </a>
              </li>
              <li>
                <a href="#tarifs" className="text-muted-foreground hover:text-primary transition-colors">
                  Tarifs
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Développé par ChattyPixel */}
          <div>
            <h3 className="font-bold text-lg mb-4">Développé par</h3>
            <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
              <Image
                src="/images/chattypixel-logo.png"
                alt="ChattyPixel Logo"
                width={48}
                height={48}
                className="rounded-lg"
              />
              <div>
                <p className="font-semibold text-primary text-lg">ChattyPixel</p>
                <p className="text-sm text-muted-foreground">Solutions web créatives</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
              ChattyPixel crée des applications web modernes et intuitives pour améliorer l'expérience utilisateur.
            </p>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">© 2024 CinémaApp. Tous droits réservés.</p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Propulsé par</span>
            <Image src="/images/chattypixel-logo.png" alt="ChattyPixel" width={20} height={20} className="rounded" />
            <span className="font-medium text-primary">ChattyPixel</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
