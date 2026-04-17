import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import vehicleData from "@/data/vehicles.json";

export function Testimonials() {
  return (
    <section className="py-24 bg-card border-y border-border overflow-hidden" id="testimonials">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary tracking-[0.3em] uppercase text-sm font-semibold mb-4 block"
          >
            Client Experiences
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-foreground"
          >
            Voices of Perfection
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {vehicleData.testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-background border border-border p-8 relative group hover:border-primary/50 transition-colors"
              data-testid={`testimonial-${testimonial.id}`}
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-primary/10 group-hover:text-primary/20 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              
              <p className="text-foreground leading-relaxed italic mb-8 text-lg font-serif">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover border border-border grayscale"
                />
                <div>
                  <h4 className="font-bold text-foreground tracking-wide">{testimonial.name}</h4>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">{testimonial.title}</p>
                </div>
              </div>
              
              <div className="mt-6 pt-4 border-t border-border text-xs text-muted-foreground uppercase tracking-widest font-mono">
                Vehicle: <span className="text-primary">{testimonial.vehicle}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
