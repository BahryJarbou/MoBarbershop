import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Clock } from "lucide-react";

const Services = () => {
  const services = [
    {
      name: "Der Signature-Schnitt",
      price: "€18",
      time: "45 min",
      desc: "Präzisionshaarschnitt, Waschen und Styling mit einem Rasiermesser-Finish im Nacken.",
    },
    {
      name: "Die Executive-Rasur",
      price: "€20",
      time: "30 min",
      desc: "Traditionelle Heiße-Tuch-Rasur mit handwerklichen Cremes und einer mehrstufigen Hautbehandlung.",
    },
    {
      name: "Bart-Modellierung & Design",
      price: "€12",
      time: "20 min",
      desc: "Formen, Trimmen und Konturieren mit Rasiermesser-Details und Bartöl-Behandlung.",
    },
    {
      name: "Das volle Ritual",
      price: "€40",
      time: "75 min",
      desc: "Unser Signature-Schnitt kombiniert mit der Executive-Rasur für das ultimative Pflegeerlebnis.",
    },
    {
      name: "Kopfrasur",
      price: "€18",
      time: "30 min",
      desc: "Glatte Rasiermesser-Kopfrasur mit Heiße-Tuch-Behandlung und feuchtigkeitsspendendem Finish.",
    },
    {
      name: "Junior-Pflege",
      price: "€15",
      time: "30 min",
      desc: "Für die jungen Herren (unter 12). Ein geduldiger, hochwertiger Schnitt für den richtigen Start.",
    },
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-gold font-mono text-sm tracking-[0.3em] uppercase mb-4 block">
            Unser Menü
          </span>
          <h1 className="font-serif text-5xl md:text-6xl text-cream">
            Leistungen & Rituale
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-12">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{
                x: i % 2 === 0 ? 10 : -10,
                backgroundColor: "rgba(212, 175, 55, 0.03)",
              }}
              viewport={{ once: true }}
              className="group border-b border-gold/10 pb-8 pt-4 px-4 -mx-4 transition-colors duration-500 cursor-default"
            >
              <div className="flex justify-between items-end mb-4">
                <h3 className="font-serif text-2xl text-cream group-hover:text-gold transition-colors">
                  {service.name}
                </h3>
                <span className="text-gold font-mono text-xl">
                  {service.price}
                </span>
              </div>
              <div className="flex items-center text-cream/40 text-xs tracking-widest uppercase mb-4">
                <Clock className="w-3 h-3 mr-2" /> {service.time}
              </div>
              <p className="text-cream/60 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 p-12 bg-black border border-gold/20 text-center">
          <h2 className="font-serif text-3xl text-cream mb-6">
            Benötigen Sie etwas Maßgeschneidertes?
          </h2>
          <p className="text-cream/60 mb-8 max-w-2xl mx-auto">
            Wir bieten maßgeschneiderte Pflegepakete für Hochzeiten, Events und
            Firmengruppen an. Kontaktieren Sie uns für eine Beratung.
          </p>
          <Link
            to="/book"
            className="inline-block bg-gold text-charcoal px-12 py-4 font-bold tracking-widest uppercase hover:bg-cream transition-colors"
          >
            Beratung buchen
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;
