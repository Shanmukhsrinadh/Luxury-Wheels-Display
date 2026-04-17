import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CalendarIcon, Car, Search } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { useState } from "react";
import { format } from "date-fns";

export function Hero() {
  const [pickupDate, setPickupDate] = useState<Date>();
  const [returnDate, setReturnDate] = useState<Date>();

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden" id="home">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat"
        style={{ backgroundPosition: "center 60%" }}
      >
        <div className="absolute inset-0 bg-background/80 bg-gradient-to-t from-background via-background/60 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 flex flex-col items-center text-center mt-12 md:mt-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-primary tracking-[0.3em] uppercase text-sm font-semibold mb-4 block" data-testid="text-hero-subtitle">
            Uncompromising Excellence
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-foreground mb-6 leading-tight" data-testid="text-hero-title">
            Drive the <br className="hidden md:block"/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-200">Extraordinary</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10" data-testid="text-hero-desc">
            Exclusive automotive concierge service for those who demand perfection. Experience the world's most prestigious vehicles.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-24">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none uppercase tracking-widest font-semibold px-10 py-6 w-full sm:w-auto" data-testid="button-hero-explore">
              Explore Fleet
            </Button>
            <Button size="lg" variant="outline" className="border-primary/50 text-foreground hover:bg-primary/10 rounded-none uppercase tracking-widest font-semibold px-10 py-6 w-full sm:w-auto" data-testid="button-hero-concierge">
              Book Concierge
            </Button>
          </div>
        </motion.div>

        {/* Booking Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="w-full max-w-5xl bg-card/80 backdrop-blur-xl border border-border p-4 md:p-6 shadow-2xl relative z-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="space-y-2 text-left">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Pick-up Date</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left font-normal border-border bg-background/50 rounded-none h-12" data-testid="input-pickup-date">
                    <CalendarIcon className="mr-2 h-4 w-4 text-primary" />
                    {pickupDate ? format(pickupDate, "PPP") : <span>Select date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar mode="single" selected={pickupDate} onSelect={setPickupDate} initialFocus />
                </PopoverContent>
              </Popover>
            </div>
            
            <div className="space-y-2 text-left">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Return Date</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left font-normal border-border bg-background/50 rounded-none h-12" data-testid="input-return-date">
                    <CalendarIcon className="mr-2 h-4 w-4 text-primary" />
                    {returnDate ? format(returnDate, "PPP") : <span>Select date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar mode="single" selected={returnDate} onSelect={setReturnDate} initialFocus />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2 text-left">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Vehicle Class</label>
              <Select>
                <SelectTrigger className="w-full border-border bg-background/50 rounded-none h-12" data-testid="select-vehicle-class">
                  <SelectValue placeholder="All Classes" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Classes</SelectItem>
                  <SelectItem value="luxury">Luxury Sedans</SelectItem>
                  <SelectItem value="sports">Sports Cars</SelectItem>
                  <SelectItem value="suv">Luxury SUVs</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none h-12 w-full uppercase tracking-widest font-semibold" data-testid="button-hero-search">
              <Search className="mr-2 h-4 w-4" /> Search
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
