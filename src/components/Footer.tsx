import { Scissors, MapPin, Instagram, Facebook } from "lucide-react";

const Footer = () => (
  <footer className="bg-black text-cream/50 py-16 border-t border-gold/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="space-y-6">
        <div className="flex items-center space-x-2">
          <Scissors className="w-6 h-6 text-gold" />
          <span className="font-serif text-xl tracking-tighter text-cream">
            MO
          </span>
        </div>
        <p className="text-sm leading-relaxed">
          Ein erstklassiger Rückzugsort für Pflege, wo traditionelles Handwerk
          auf moderne Präzision trifft. Erleben Sie das moderne Erbe.
        </p>
      </div>

      <div>
        <h4 className="text-gold font-serif text-lg mb-6">Standort</h4>
        <div className="flex items-start space-x-3 text-sm">
          <MapPin className="w-5 h-5 text-gold shrink-0" />
          <span>
            Hasseldieksdammer Weg 12 a,
            <br />
            24116 Kiel
          </span>
        </div>
      </div>

      <div>
        <h4 className="text-gold font-serif text-lg mb-6">Öffnungszeiten</h4>
        <ul className="text-sm space-y-2">
          <li className="flex justify-between">
            <span>Mo - Fr</span> <span>09:00 - 18:00</span>
          </li>
          <li className="flex justify-between">
            <span>Samstag</span> <span>09:00 - 17:00</span>
          </li>
          <li className="flex justify-between">
            <span>Sonntag</span> <span>Geschlossen</span>
          </li>
        </ul>
      </div>

      <div>
        <h4 className="text-gold font-serif text-lg mb-6">Folgen Sie uns</h4>
        <div className="flex space-x-4">
          <a
            href="https://www.instagram.com/mo_barbershop_kiel/"
            target="_blank"
            className="hover:text-gold transition-colors"
          >
            <Instagram className="w-6 h-6" />
          </a>
          <a
            href="https://www.facebook.com/people/Mos-Barbershop/100065391093864/"
            target="_blank"
            className="hover:text-gold transition-colors"
          >
            <Facebook className="w-6 h-6" />
          </a>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-cream/5 text-center text-xs tracking-widest uppercase">
      © 2026 Barbershop MO. Alle Rechte vorbehalten.
    </div>
  </footer>
);

export default Footer;
