import heroImage from "@/assets/jp_headshot.png";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Johnny Panzarella" 
          className="w-full h-full object-cover object-center animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-background/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 mt-[300px]">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-shadow mb-4 font-[family-name:var(--font-display)] opacity-0 animate-fade-in-up tracking-tight uppercase">
          Johnny Panzarella
        </h1>
        <div className="w-24 h-1 bg-primary mx-auto mb-6 opacity-0 animate-fade-in-up [animation-delay:0.3s]" />
        <p className="text-xl md:text-2xl text-foreground/90 text-shadow font-light tracking-wide opacity-0 animate-fade-in-up [animation-delay:0.5s]">
          Professional Voiceover Talent
        </p>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-foreground/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};
