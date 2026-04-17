import { motion } from "framer-motion";
import { Plane, Clock, Shield, Briefcase, Car, Calendar } from "lucide-react";

const services = [
  {
    icon: <Plane className="h-8 w-8 text-primary" />,
    title: "Airport Transfer",
    description: "Seamless, discreet transfers from private terminals and major airports directly to your destination.",
  },
  {
    icon: <Shield className="h-8 w-8 text-primary" />,
    title: "Chauffeur Service",
    description: "Highly trained, background-checked professional drivers providing exceptional service and security.",
  },
  {
    icon: <Clock className="h-8 w-8 text-primary" />,
    title: "Hourly Rental",
    description: "Flexible hourly engagements for business meetings, shopping, or city tours on your exact schedule.",
  },
  {
    icon: <Calendar className="h-8 w-8 text-primary" />,
    title: "Wedding & Events",
    description: "Make a statement with our pristine ultra-luxury fleet for your most important life moments.",
  },
  {
    icon: <Briefcase className="h-8 w-8 text-primary" />,
    title: "Corporate Fleet",
    description: "Tailored mobility solutions for executive teams, roadshows, and VIP client transportation.",
  },
  {
    icon: <Car className="h-8 w-8 text-primary" />,
    title: "Long-Term Lease",
    description: "Exclusive long-term arrangements for seasonal residents and extended business engagements.",
  },
];

export function Services() {
  return (
    <section className="py-24 bg-background" id="services">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary tracking-[0.3em] uppercase text-sm font-semibold mb-4 block"
          >
            Exquisite Services
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6"
          >
            More Than Just a Rental
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            We provide a comprehensive automotive concierge experience tailored to the exact requirements of our discerning clientele.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card border border-border p-8 hover:border-primary/50 transition-colors group relative overflow-hidden"
              data-testid={`card-service-${index}`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-primary/10 transition-colors"></div>
              <div className="mb-6 bg-background inline-flex p-4 border border-border">
                {service.icon}
              </div>
              <h3 className="text-xl font-serif font-bold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
