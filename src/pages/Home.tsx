import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Award, Scissors, Users } from "lucide-react";
import { ChevronRight } from "lucide-react";
import Services from "./Services";
import About from "./About";
import image1 from "../assets/image1.jpeg";
import image2 from "../assets/image5.jpeg";
import image3 from "../assets/image6.jpeg";
const Home = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section
        id="home"
        className="relative h-[90vh] flex items-center overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/barber-shop/1920/1080?grayscale"
            alt="Barber Shop Interior"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-r from-charcoal via-charcoal/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="text-gold font-mono text-sm tracking-[0.3em] uppercase mb-4 block">
              Seit 2018
            </span>
            <h1 className="font-serif text-6xl md:text-8xl text-cream leading-tight mb-8">
              Die Kunst der <br />
              <span className="italic text-gold">Verfeinerung.</span>
            </h1>
            <p className="text-lg text-cream/70 mb-10 leading-relaxed max-w-lg">
              Wir glauben, dass Pflege mehr als nur eine Dienstleistung ist –
              sie ist ein Ritual. Treten Sie ein in einen Raum, der für den
              modernen Gentleman geschaffen wurde, der Tradition und Präzision
              schätzt.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/book"
                className="bg-gold text-charcoal px-10 py-4 font-bold tracking-widest uppercase hover:bg-cream transition-colors text-center"
              >
                Termin buchen
              </Link>
              <Link
                to="/#services"
                className="border border-gold text-gold px-10 py-4 font-bold tracking-widest uppercase hover:bg-gold hover:text-charcoal transition-all text-center"
              >
                Leistungen ansehen
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              {
                icon: Award,
                title: "Meister-Barbiere",
                desc: "Unser Team besteht aus Branchenveteranen mit jahrzehntelanger kombinierter Erfahrung.",
              },
              {
                icon: Scissors,
                title: "Premium-Werkzeuge",
                desc: "Wir verwenden nur feinsten japanischen Stahl und handwerkliche Pflegeprodukte.",
              },
              {
                icon: Users,
                title: "Kuratiertes Erlebnis",
                desc: "Kostenloser Premium-Kaffee oder Whiskey zu jeder Signature-Dienstleistung.",
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="text-center space-y-6"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-gold/30 bg-gold/5">
                  <feature.icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-serif text-2xl text-cream">
                  {feature.title}
                </h3>
                <p className="text-cream/60 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Teaser */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="font-serif text-4xl md:text-5xl text-cream mb-6">
                Mit Präzision gefertigt
              </h2>
              <p className="text-cream/60">
                Jeder Schnitt ist ein Gespräch zwischen tradition und Ihrem
                persönlichen Stil. Entdecken Sie unsere Signature-Looks.
              </p>
            </div>
            <Link
              to="/#about"
              className="text-gold font-mono text-sm tracking-widest uppercase flex items-center group"
            >
              Unsere Geschichte erfahren{" "}
              <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-150">
            <div className="md:col-span-2 relative group overflow-hidden">
              <img
                src={image1}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="font-serif text-2xl italic">
                  Moderne Frisuren
                </span>
              </div>
            </div>
            <div className="relative group overflow-hidden">
              <img
                src={image2}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="font-serif text-2xl italic">
                  Heiße-Tuch-Rasur
                </span>
              </div>
            </div>
            <div className="relative group overflow-hidden">
              <img
                src={image3}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="font-serif text-2xl italic">
                  Bart-Modellierung
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services">
        <Services />
      </section>

      {/* About Section */}
      <section id="about">
        <About />
      </section>
    </div>
  );
};

export default Home;
