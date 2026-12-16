import { Mic } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border border-foreground/50 flex items-center justify-center">
              <Mic className="w-4 h-4 text-foreground/50" />
            </div>
            <span className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Johnny Panzarella. All rights reserved.
            </span>
          </div>
          
          <nav className="flex gap-6">
            <a href="#demos" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Demos
            </a>
            <a href="#portfolio" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Portfolio
            </a>
            <a href="#testimonials" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Testimonials
            </a>
            <a href="#contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};
