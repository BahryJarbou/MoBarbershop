import { motion } from "motion/react";
import { Link } from "react-router-dom";

import image1 from "../assets/image1.jpeg";
import image2 from "../assets/image2.jpeg";
import image3 from "../assets/image3.jpeg";
import image4 from "../assets/image4.jpeg";
import image5 from "../assets/image5.jpeg";
import image6 from "../assets/image6.jpeg";

const Gallery = () => {
  const transformations = [
    {
      title: "Klassischer Business-Look",
      before: image1,
      after: image2,
      desc: "Vom unordentlichen Aufwuchs zum präzisen Seitenscheitel mit sauberem Fade.",
    },
    {
      title: "Moderner Pompadour",
      before: image3,
      after: image4,
      desc: "Transformation eines vollen Barts und langer Haare in einen scharfen, modernen Look.",
    },
    {
      title: "Bart-Transformation",
      before: image5,
      after: image6,
      desc: "Konturierung und Pflege eines wilden Barts für ein markantes Erscheinungsbild.",
    },
    {
      title: "Texturierter Crop",
      before: "https://picsum.photos/seed/before4/600/800?grayscale",
      after: "https://picsum.photos/seed/after4/600/800",
      desc: "Ein frischer, texturierter Look mit Fokus auf natürliches Volumen und Bewegung.",
    },
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-gold font-mono text-sm tracking-[0.3em] uppercase mb-4 block">
            Handwerkskunst
          </span>
          <h1 className="font-serif text-5xl md:text-6xl text-cream">
            Vorher & Nachher
          </h1>
          <p className="text-cream/60 mt-6 max-w-2xl mx-auto">
            Erleben Sie die Verwandlung. Unsere Galerie zeigt die Präzision und
            Leidenschaft, die wir in jeden Schnitt und jede Rasur stecken.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {transformations.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="space-y-6 group"
            >
              <div className="grid grid-cols-2 gap-4 relative">
                <div className="relative overflow-hidden">
                  <img
                    src={item.before}
                    alt="Vorher"
                    className="w-full h-100 object-cover border border-gold/10"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 border border-gold/20">
                    <span className="text-[10px] uppercase tracking-widest text-cream/70">
                      Vorher
                    </span>
                  </div>
                </div>
                <div className="relative overflow-hidden">
                  <img
                    src={item.after}
                    alt="Nachher"
                    className="w-full h-100 object-cover border border-gold/20 group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-gold/80 backdrop-blur-md px-3 py-1 border border-gold/20">
                    <span className="text-[10px] uppercase tracking-widest text-charcoal font-bold">
                      Nachher
                    </span>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-2xl text-gold">{item.title}</h3>
                <p className="text-cream/60 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-32 text-center">
          <h2 className="font-serif text-3xl text-cream mb-8">
            Bereit für Ihre eigene Verwandlung?
          </h2>
          <Link
            to="/book"
            className="inline-block bg-gold text-charcoal px-12 py-4 font-bold tracking-widest uppercase hover:bg-cream transition-colors"
          >
            Jetzt Termin vereinbaren
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
