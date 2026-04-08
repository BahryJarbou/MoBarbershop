import { motion } from "motion/react";
import { Phone } from "lucide-react";

const CallToBook = () => {
  return (
    <div className="pt-40 pb-24 min-h-[80vh] flex items-center justify-center">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-black/50 border border-gold/10 p-12 md:p-20 backdrop-blur-xl space-y-12"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gold/10 border border-gold/30">
            <Phone className="w-10 h-10 text-gold" />
          </div>

          <div className="space-y-6">
            <h1 className="font-serif text-4xl md:text-6xl text-cream">
              Termin vereinbaren
            </h1>
            <p className="text-cream/60 text-lg max-w-md mx-auto leading-relaxed">
              Für ein erstklassiges Erlebnis und persönliche Beratung bitten wir
              Sie, Ihren Termin telefonisch zu vereinbaren.
            </p>
          </div>

          <div className="space-y-8">
            <a
              href="tel:+441234567890"
              className="inline-block bg-gold text-charcoal px-12 py-6 text-2xl font-bold tracking-widest uppercase hover:bg-cream transition-all transform hover:scale-105"
            >
              0431 69126912
            </a>

            <div className="pt-8 border-t border-gold/10">
              <h3 className="text-gold font-mono text-sm tracking-widest uppercase mb-4">
                Öffnungszeiten
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm text-cream/60 max-w-xs mx-auto">
                <span className="text-left">Mo - Fr</span>
                <span className="text-right">09:00 - 20:00</span>
                <span className="text-left">Samstag</span>
                <span className="text-right">10:00 - 18:00</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
export default CallToBook;
