import { motion } from "framer-motion";
import { CheckCircle2, Star, ShieldCheck, MapPin, Headphones, Car } from "lucide-react";

const reasons = [
  {
    icon: <Headphones className="h-6 w-6" />,
    title: "24/7 Concierge",
    desc: "Dedicated personal manager available around the clock.",
    stat: "24/7"
  },
  {
    icon: <ShieldCheck className="h-6 w-6" />,
    title: "Fully Insured",
    desc: "Comprehensive premium coverage included as standard.",
    stat: "100%"
  },
  {
    icon: <MapPin className="h-6 w-6" />,
    title: "Flexible Pickup",
    desc: "Delivery to any hotel, airport, or private residence.",
    stat: "Anywhere"
  },
  {
    icon: <CheckCircle2 className="h-6 w-6" />,
    title: "Elite Chauffeurs",
    desc: "Discreet, multilingual, background-checked professionals.",
    stat: "Top 1%"
  },
  {
    icon: <Car className="h-6 w-6" />,
    title: "Premium Fleet",
    desc: "Meticulously maintained vehicles under 2 years old.",
    stat: "100+"
  },
  {
    icon: <Star className="h-6 w-6" />,
    title: "5-Star Rated",
    desc: "Consistently flawless reviews from elite clientele.",
    stat: "5.0"
  },
];

export function WhyUs() {
  return (
    <section className="py-24 bg-background relative overflow-hidden" id="why-us">
      {/* Abstract Background Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-1/3">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary tracking-[0.3em] uppercase text-sm font-semibold mb-4 block"
            >
              The Apex Standard
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6"
            >
              Why Choose Us
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground text-lg mb-8"
            >
              We don't just provide vehicles; we deliver peace of mind. Every aspect of our service is designed to exceed the expectations of the world's most demanding clients.
            </motion.p>
            
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.3 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80" 
                alt="Luxury Details" 
                className="w-full h-64 object-cover border border-border grayscale hover:grayscale-0 transition-all duration-700"
              />
            </motion.div>
          </div>
          
          <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {reasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 items-start"
              >
                <div className="text-primary bg-card border border-border p-3 shrink-0">
                  {reason.icon}
                </div>
                <div>
                  <h3 className="text-xl font-serif font-bold text-foreground mb-2 flex items-baseline gap-2">
                    {reason.title} 
                    <span className="text-sm font-mono text-primary ml-auto">{reason.stat}</span>
                  </h3>
                  <p className="text-muted-foreground text-sm">{reason.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
