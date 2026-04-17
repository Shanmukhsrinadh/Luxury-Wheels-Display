import { motion } from "framer-motion";
import vehicleData from "@/data/vehicles.json";

export function Categories({ onSelectCategory }: { onSelectCategory: (id: string) => void }) {
  const { categories } = vehicleData;

  return (
    <section className="py-24 bg-card" id="categories">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary tracking-[0.3em] uppercase text-sm font-semibold mb-4 block"
            >
              The Fleet
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif font-bold text-foreground"
            >
              Curated Masterpieces
            </motion.h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer border border-border bg-background p-6 hover:border-primary/50 transition-all duration-300"
              onClick={() => onSelectCategory(category.id)}
              data-testid={`card-category-${category.id}`}
            >
              <div className="flex justify-between items-start mb-12">
                <h3 className="text-2xl font-serif font-bold text-foreground group-hover:text-primary transition-colors">{category.label}</h3>
                <span className="text-sm font-mono text-muted-foreground border border-border px-2 py-1">{category.count > 9 ? category.count : `0${category.count}`}</span>
              </div>
              <p className="text-muted-foreground text-sm uppercase tracking-wider">{category.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
