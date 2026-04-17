import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import vehicleData from "@/data/vehicles.json";
import { Settings, Users, Fuel, Gauge, Star } from "lucide-react";
import { useState } from "react";

export function FeaturedVehicles({ selectedCategory = "all" }: { selectedCategory?: string }) {
  const [activeCategory, setActiveCategory] = useState(selectedCategory);
  
  const filteredVehicles = vehicleData.vehicles.filter(v => 
    v.featured && (activeCategory === "all" || v.category === activeCategory)
  );

  return (
    <section className="py-24 bg-card border-y border-border" id="vehicles">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary tracking-[0.3em] uppercase text-sm font-semibold mb-4 block"
            >
              Exclusive Selection
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif font-bold text-foreground"
            >
              Featured Vehicles
            </motion.h2>
          </div>
          
          {/* Category Filter Bar */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2"
          >
            <button 
              onClick={() => setActiveCategory("all")}
              className={`px-4 py-2 text-sm uppercase tracking-wider font-semibold border transition-colors ${activeCategory === "all" ? "bg-primary text-primary-foreground border-primary" : "bg-transparent text-muted-foreground border-border hover:border-primary"}`}
            >
              All
            </button>
            {vehicleData.categories.slice(0,4).map(cat => (
              <button 
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 text-sm uppercase tracking-wider font-semibold border transition-colors ${activeCategory === cat.id ? "bg-primary text-primary-foreground border-primary" : "bg-transparent text-muted-foreground border-border hover:border-primary"}`}
              >
                {cat.label}
              </button>
            ))}
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredVehicles.map((vehicle, index) => (
            <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-background border border-border overflow-hidden"
              data-testid={`card-vehicle-${vehicle.id}`}
            >
              <div className="relative h-[300px] overflow-hidden">
                <div className="absolute top-4 right-4 z-10 bg-background/80 backdrop-blur border border-border px-3 py-1 text-sm font-mono">
                  <span className="text-primary font-bold">${vehicle.price}</span> / {vehicle.priceUnit}
                </div>
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              
              <div className="p-6 md:p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-primary text-xs uppercase tracking-widest font-semibold mb-2 block">{vehicle.categoryLabel}</span>
                    <h3 className="text-2xl font-serif font-bold text-foreground">{vehicle.name}</h3>
                  </div>
                  <div className="flex items-center gap-1 text-sm font-mono border border-border px-2 py-1">
                    <Star className="w-3 h-3 fill-primary text-primary" /> {vehicle.rating}
                  </div>
                </div>
                
                <div className="grid grid-cols-4 gap-4 py-6 border-y border-border/50 mb-6">
                  <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground" title="Seats">
                    <Users className="w-5 h-5" />
                    <span className="text-xs font-mono">{vehicle.seats}</span>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground" title="Transmission">
                    <Settings className="w-5 h-5" />
                    <span className="text-xs font-mono text-center leading-tight">{vehicle.transmission.slice(0,4)}</span>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground" title="Fuel">
                    <Fuel className="w-5 h-5" />
                    <span className="text-xs font-mono text-center leading-tight">{vehicle.fuel}</span>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground" title="Mileage">
                    <Gauge className="w-5 h-5" />
                    <span className="text-xs font-mono text-center leading-tight">{vehicle.mileage === 'Unlimited' ? 'Unltd' : vehicle.mileage}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground hidden sm:block">
                    {vehicle.features[0]} • {vehicle.features[1]}
                  </div>
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none uppercase tracking-widest font-semibold w-full sm:w-auto" data-testid={`button-book-${vehicle.id}`}>
                    Reserve
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
