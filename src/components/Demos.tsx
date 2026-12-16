import { AudioPlayer } from "./AudioPlayer";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

const demos = [
  {
    title: "Political – Produced",
    src: "/audio/political-produced.mp3",
  },
  {
    title: "Imaging – Radio",
    src: "/audio/johnny_panzarella_radio_image_demo.mp3",
  },
  {
    title: "Imaging – Sports Radio",
    src: "/audio/radio-sports-imaging.mp3",
  },
  {
    title: "Imaging – Affiliate",
    src: "/audio/johnny_panzarella_affiliate.mp3",
  },
  {
    title: "Television – Promo",
    src: "/audio/television-promo.mp3",
  },
  {
    title: "Television – Promo 2",
    src: "/audio/television-promo-2.mp3",
  },
  {
    title: "Trailer",
    src: "/audio/trailer.mp3",
  },
  {
    title: "Commercial",
    src: "/audio/commercial-demo.mp3",
  },
  {
    title: "Narration",
    src: "/audio/narration.mp3",
  },
  {
    title: "Automotive",
    src: "/audio/automotive.mp3",
  },
  {
    title: "Furniture",
    src: "/audio/furniture-2020.mp3",
  },
];

export const Demos = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="demos" className="py-20 bg-secondary/30">
      <div 
        ref={ref}
        className={cn(
          "container mx-auto px-6 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}
      >
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-[family-name:var(--font-display)]">
            DEMOS
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {demos.map((demo) => (
            <AudioPlayer key={demo.title} title={demo.title} src={demo.src} />
          ))}
        </div>
      </div>
    </section>
  );
};
