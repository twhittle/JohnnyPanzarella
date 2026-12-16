import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Play } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

const videoItems = [
  {
    title: "Bosch Big Game Ad 2025",
    youtubeId: "Zn_sUFnwHDg",
    category: "Commercial",
  },
  {
    title: "Montel Williams Show",
    youtubeId: "ZjduB8SXjhU",
    category: "Television",
  },
  {
    title: "Remembering Columbine",
    youtubeId: "sQBf9Q_1xjk",
    category: "Documentary",
  },
  {
    title: "Interstate Batteries",
    youtubeId: "AgGl0A0nUe8",
    category: "Commercial",
  },
  {
    title: "Secret Saturdays - Cartoon Network",
    youtubeId: "Fbu8iHQJEwI",
    category: "Animation",
  },
  {
    title: "TXA21 Friday Night Baseball",
    youtubeId: "zftI1wPiAoo",
    category: "Sports",
  },
  {
    title: "Dunkin Donuts",
    youtubeId: "ES-e_qP2-hA",
    category: "Commercial",
  },
  {
    title: "The Weather Channel",
    youtubeId: "HsaaEDChKGk",
    category: "Television",
  },
  {
    title: "Hardcore4Life Meets Darkness4Life",
    youtubeId: "5TV3YTjp1UA",
    category: "Event",
  },
];

const VideoCard = ({ video }: { video: typeof videoItems[0] }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <Card className="bg-card border-border overflow-hidden group hover:border-primary/50 transition-colors">
      <div className="relative aspect-video">
        {isPlaying ? (
          <iframe
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        ) : (
          <>
            <img
              src={`https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg`}
              alt={video.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;
              }}
            />
            <button
              onClick={() => setIsPlaying(true)}
              className="absolute inset-0 flex items-center justify-center bg-background/40 group-hover:bg-background/20 transition-colors"
            >
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-8 h-8 text-primary-foreground ml-1" />
              </div>
            </button>
          </>
        )}
      </div>
      <div className="p-4">
        <span className="text-xs text-primary uppercase tracking-wider">{video.category}</span>
        <h3 className="text-sm font-semibold mt-1 text-foreground">{video.title}</h3>
      </div>
    </Card>
  );
};

export const Portfolio = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="portfolio" className="py-20">
      <div 
        ref={ref}
        className={cn(
          "container mx-auto px-6 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}
      >
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            VIDEO DEMOS & WORK
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Watch samples of my voiceover work across commercials, television, documentaries, and more.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {videoItems.map((video) => (
            <VideoCard key={video.youtubeId} video={video} />
          ))}
        </div>
      </div>
    </section>
  );
};
