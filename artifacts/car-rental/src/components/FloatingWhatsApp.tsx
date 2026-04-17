import { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-8 duration-500">
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <a
              href="https://wa.me/+1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="relative flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:scale-110 transition-transform duration-300"
              data-testid="link-floating-whatsapp"
            >
              <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-75"></div>
              <FaWhatsapp size={28} className="relative z-10" />
            </a>
          </TooltipTrigger>
          <TooltipContent side="left" className="bg-background border-border text-foreground font-medium uppercase tracking-wider text-xs">
            <p>Chat with us</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
}
