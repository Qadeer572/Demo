import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Factory, Thermometer } from "lucide-react";

const Index = () => (
  <div className="min-h-screen industrial-gradient flex items-center justify-center">
    <div className="container mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <h1 className="font-display text-4xl md:text-6xl font-bold text-primary-foreground mb-4">
          Industrial Engineering Demo
        </h1>
        <p className="text-primary-foreground/60 text-lg max-w-xl mx-auto">
          Select a website to preview. Both are fully responsive, interactive demonstration sites.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {[
          {
            brand: "CNN Engineering",
            path: "/cnn",
            icon: Factory,
            desc: "Industrial Sheet Metal & Engineering Solutions — products, manufacturing services, and drawing upload tools.",
          },
          {
            brand: "AIC Engineering",
            path: "/aic",
            icon: Thermometer,
            desc: "Global Industrial Insulation & Energy Efficiency — jackets, cladding, energy calculator, and RFQ system.",
          },
        ].map((site, i) => (
          <motion.div
            key={site.path}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
          >
            <Link
              to={site.path}
              className="block bg-primary-foreground/5 border border-primary-foreground/10 rounded-xl p-8 hover:bg-primary-foreground/10 hover:border-accent/40 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-lg bg-accent/20 flex items-center justify-center mb-5">
                <site.icon className="text-accent" size={28} />
              </div>
              <h2 className="font-display text-2xl font-bold text-primary-foreground mb-3">{site.brand}</h2>
              <p className="text-primary-foreground/50 text-sm leading-relaxed mb-6">{site.desc}</p>
              <span className="inline-flex items-center gap-2 text-accent font-display font-semibold text-sm group-hover:gap-3 transition-all">
                Enter Site <ArrowRight size={16} />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

export default Index;
