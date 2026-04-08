import { motion } from "motion/react";
import { Star } from "lucide-react";
import image1 from "../assets/MO.jpeg";
const About = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <img
              src={image1}
              alt="The Founder"
              className="w-full grayscale hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="space-y-8">
            <span className="text-gold font-mono text-sm tracking-[0.3em] uppercase block">
              Die Geschichte
            </span>
            <h1 className="font-serif text-5xl text-cream leading-tight">
              Erbe in jedem <span className="italic text-gold">Strich.</span>
            </h1>
            <p className="text-cream/70 leading-relaxed text-lg">
              Gegründet von Meister-Barbier Mo im Jahr 2018, wurde Barbershop MO
              aus dem Wunsch heraus geboren, zu den Wurzeln des Handwerks
              zurückzukehren. In einer Ära schneller, unpersönlicher
              Dienstleistungen haben wir einen anderen Weg gewählt.
            </p>
            <p className="text-cream/70 leading-relaxed">
              Unser Shop ist mehr als nur ein Ort für einen Haarschnitt; er ist
              ein Gemeinschaftszentrum, in dem Geschichten geteilt,
              Freundschaften geschlossen und jeder Kunde mit dem Respekt
              behandelt wird, den er verdient. Wir kombinieren bewährte
              Techniken mit moderner Ästhetik, um sicherzustellen, dass Sie gut
              aussehen und sich bestens fühlen.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div>
                <span className="block text-3xl font-serif text-gold mb-2">
                  15+
                </span>
                <span className="text-xs tracking-widest uppercase text-cream/40">
                  Jahre Erfahrung
                </span>
              </div>
              <div>
                <span className="block text-3xl font-serif text-gold mb-2">
                  10k+
                </span>
                <span className="text-xs tracking-widest uppercase text-cream/40">
                  Zufriedene Kunden
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-black py-24 px-12 border-y border-gold/10">
          <div className="max-w-3xl mx-auto text-center space-y-12">
            <Star className="w-12 h-12 text-gold mx-auto" />
            <blockquote className="font-serif text-3xl md:text-4xl text-cream italic leading-snug">
              "Ein Barbier ist nicht nur jemand, der Haare schneidet. Er ist ein
              Vertrauter, ein Handwerker und ein Bewahrer der Tradition."
            </blockquote>
            <cite className="block text-gold font-mono tracking-widest uppercase">
              — Mo, Gründer
            </cite>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
