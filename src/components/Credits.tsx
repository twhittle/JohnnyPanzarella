import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

export const Credits = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-16 px-6" style={{ backgroundColor: "#796998" }}>
      <div 
        ref={ref}
        className={cn(
          "container mx-auto max-w-4xl text-center transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}
      >
        <p className="text-lg md:text-xl leading-relaxed text-white">
          "Johnny's acting experience includes featured roles opposite{" "}
          <a 
            href="https://www.imdb.com/name/nm0000421/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="underline hover:opacity-80 transition-opacity"
          >
            Cuba Gooding Jr.
          </a>
          ,{" "}
          <a 
            href="https://www.imdb.com/name/nm0000885" 
            target="_blank" 
            rel="noopener noreferrer"
            className="underline hover:opacity-80 transition-opacity"
          >
            Ned Beatty
          </a>
          ,{" "}
          <a 
            href="https://www.imdb.com/name/nm0105672/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="underline hover:opacity-80 transition-opacity"
          >
            Andre Braugher
          </a>
          ,{" "}
          <a 
            href="https://www.imdb.com/name/nm0001556/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="underline hover:opacity-80 transition-opacity"
          >
            David Morse
          </a>
          ,{" "}
          <a 
            href="https://www.imdb.com/name/nm0005266/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="underline hover:opacity-80 transition-opacity"
          >
            Craig T. Nelson
          </a>
          {" "}and{" "}
          <a 
            href="https://www.imdb.com/name/nm0000246/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="underline hover:opacity-80 transition-opacity"
          >
            Bruce Willis
          </a>
          …where he went toe to toe and more than held his own…he can surely tell your story."
        </p>
      </div>
    </section>
  );
};
