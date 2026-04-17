import { motion } from "framer-motion";
import { FaInstagram, FaTwitter, FaLinkedinIn, FaYoutube } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="bg-[#050505] pt-20 pb-10 border-t border-border">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-2">
            <a href="#" className="text-2xl font-serif font-bold text-foreground tracking-wider flex items-center gap-2 mb-6">
              APEX <span className="text-primary">MOTORS</span>
            </a>
            <p className="text-muted-foreground max-w-sm mb-8">
              The world's premier automotive concierge service. Delivering uncompromising excellence and exclusive access to the finest vehicles on earth.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-colors" data-testid="link-social-instagram">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-colors" data-testid="link-social-twitter">
                <FaTwitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-colors" data-testid="link-social-linkedin">
                <FaLinkedinIn size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary transition-colors" data-testid="link-social-youtube">
                <FaYoutube size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-foreground font-serif font-bold mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-muted-foreground hover:text-primary transition-colors text-sm uppercase tracking-wider">Home</a></li>
              <li><a href="#services" className="text-muted-foreground hover:text-primary transition-colors text-sm uppercase tracking-wider">Services</a></li>
              <li><a href="#vehicles" className="text-muted-foreground hover:text-primary transition-colors text-sm uppercase tracking-wider">The Fleet</a></li>
              <li><a href="#why-us" className="text-muted-foreground hover:text-primary transition-colors text-sm uppercase tracking-wider">Why Us</a></li>
              <li><a href="#gallery" className="text-muted-foreground hover:text-primary transition-colors text-sm uppercase tracking-wider">Gallery</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-foreground font-serif font-bold mb-6 uppercase tracking-widest text-sm">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm uppercase tracking-wider">Terms of Service</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm uppercase tracking-wider">Privacy Policy</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm uppercase tracking-wider">Insurance Policy</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm uppercase tracking-wider">Cancellation Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm font-mono">
            &copy; {new Date().getFullYear()} APEX MOTORS. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs uppercase tracking-widest">
            Excellence Without Compromise
          </p>
        </div>
      </div>
    </footer>
  );
}
