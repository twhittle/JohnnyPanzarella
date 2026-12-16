import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

// Import downloaded images
import discoveryChannel from "@/assets/appearances/discovery-channel.png";
import discoveryTimes from "@/assets/appearances/discovery-times.png";
import discoveryScience from "@/assets/appearances/discovery-science.png";
import wxrr from "@/assets/appearances/wxrr.png";
import portland from "@/assets/appearances/portland.png";
import kzzk from "@/assets/appearances/kzzk.png";
import wglx from "@/assets/appearances/wglx.webp";
import thecave from "@/assets/appearances/104-7thecave.png";
import tlc from "@/assets/appearances/tlc.png";
import military from "@/assets/appearances/military.png";
import travel from "@/assets/appearances/travel.png";
import homicide from "@/assets/appearances/homicide.png";
import amw from "@/assets/appearances/amw.png";
import aw from "@/assets/appearances/aw.png";
import district from "@/assets/appearances/district.png";
import wire from "@/assets/appearances/wire.png";
import hack from "@/assets/appearances/hack.png";
import theCorner from "@/assets/appearances/the-corner.png";
import shadowboxer from "@/assets/appearances/shadowboxer.png";
import twelveMonkeys from "@/assets/appearances/12monkeys.png";
import albany from "@/assets/appearances/albany.png";
import kvweRattler from "@/assets/appearances/kvwe-rattler.png";
import floridaManRadio from "@/assets/appearances/florida-man-radio.png";
import wekrElk from "@/assets/appearances/wekr-elk.png";

const featuredOn = [
  "Battlefield 3 Trailer",
  "Dateline NBC",
  "FOX News Channel",
  "VH1",
  "Comedy Central",
  "A&E",
  "Nickelodeon",
  "Need for Speed (Trailer)",
  "Alien Fear (Trailer)",
  "Battle Pirates (Trailer)",
  "The History Channel",
  "Isuzu",
  "Six Flags",
  "USA Today",
  "AT&T",
  "Sony Music",
];

const cableAppearances = [
  {
    title: "Discovery Channel",
    shows:
      "Your Worst Animal Nightmares / Ultimate Animal Dads / Chinese Zodiac / Extreme Contact / Venom ER / Dragon Tales / Spy on the Wild / Crocodile Hunter / Call of the Wild / White House Pets / Polar Bears Uncovered / Dog Tales / World's Most Dangerous Stunts / Cave of the Glowing Skulls / Trapped: The Chilean Miner Story / The Rise of Man / Becoming Alexander / Sperm Whales / Ant Wars / Tip of the Spear",
    image: discoveryChannel,
  },
  {
    title: "Discovery Times",
    shows:
      "Expedition Everest / City Underground / Rendezvous With Saturn's Moon / Utah Dino Graveyard / Hurricane Force / Wild Fires",
    image: discoveryTimes,
  },
  {
    title: "Discovery Science",
    shows: "Seoul Mates / The Price of Victory / Intersticials / Osama bin Laden",
    image: discoveryScience,
  },
  {
    title: "The Learning Channel",
    shows: "Junkyard Wars / Critical Incident",
    image: tlc,
  },
  {
    title: "Military Channel",
    shows: "Shadow Ops",
    image: military,
  },
  {
    title: "Travel Channel",
    shows:
      "Travel Advisory: Cruise Ship Disasters / Travel Advisory: Behind Enemy Lines",
    image: travel,
  },
];

const onCameraAppearances = [
  {
    title: "Homicide: Life on the Street (NBC)",
    image: homicide,
  },
  {
    title: "America's Most Wanted (FOX)",
    image: amw,
  },
  {
    title: "Another World (NBC)",
    image: aw,
  },
  {
    title: "The District (CBS)",
    image: district,
  },
  {
    title: "The Wire (HBO)",
    image: wire,
  },
  {
    title: "Hack (CBS)",
    image: hack,
  },
  {
    title: "The Corner (Motion Picture)",
    image: theCorner,
  },
  {
    title: "Shadowboxer (Motion Picture)",
    image: shadowboxer,
  },
  {
    title: "12 Monkeys (Motion Picture)",
    image: twelveMonkeys,
  },
];

const radioImaging = [
  { title: "WXRR - Hattiesburg, MS", image: wxrr },
  { title: "WBLM - Portland, ME", image: portland },
  { title: "KZZK - Quincy, IL", image: kzzk },
  { title: "WGLX - Plover, WI", image: wglx },
  { title: "KKLH 104.7 The Cave - Springfield, MO", image: thecave },
  { title: "The CW - Albany, NY", image: albany },
  { title: "KVWE 102.9 The Rattler - Amarillo, TX", image: kvweRattler },
  { title: "WZLB 103.1 Florida Man Radio - Fort Walton Beach, FL", image: floridaManRadio },
  { title: "WEKR 98.5 The Elk - Fayetteville, TN", image: wekrElk },
];

export const Appearances = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="appearances" className="py-20" style={{ backgroundColor: '#796998' }}>
      <div
        ref={ref}
        className={cn(
          "container mx-auto px-6 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}
      >
        {/* Some Other Stuff Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-[family-name:var(--font-display)]">
            SOME OTHER STUFF THESE PIPES ARE FEATURED ON…
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-8" />
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {featuredOn.map((item) => (
              <span
                key={item}
                className="px-4 py-2 bg-card border border-border rounded-full text-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Other Appearances / Work Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-[family-name:var(--font-display)]">
            OTHER APPEARANCES / WORK
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto" />
        </div>

        {/* Cable Section */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold mb-6 text-primary uppercase drop-shadow-md">CABLE</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cableAppearances.map((item) => (
              <div
                key={item.title}
                className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-colors"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-40 object-contain bg-black p-4"
                />
                <div className="p-4">
                  <h4 className="font-medium text-sm mb-2">{item.title}</h4>
                  <p className="text-xs text-muted-foreground line-clamp-3">
                    {item.shows}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* On Camera Section */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold mb-6 text-primary uppercase drop-shadow-md">
            ON CAMERA
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {onCameraAppearances.map((item) => (
              <div
                key={item.title}
                className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-colors"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-32 object-contain bg-black p-2"
                />
                <div className="p-3">
                  <h4 className="font-medium text-xs text-center">
                    {item.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Radio/TV Imaging Section */}
        <div>
          <h3 className="text-xl font-semibold mb-6 text-primary uppercase drop-shadow-md">
            RADIO / TV IMAGING
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {radioImaging.map((item) => (
              <div
                key={item.title}
                className="bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-colors"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-24 object-contain bg-black p-2"
                />
                <div className="p-2">
                  <h4 className="font-medium text-xs text-center">
                    {item.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
