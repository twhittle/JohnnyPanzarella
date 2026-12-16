import { Card } from "@/components/ui/card";
import { Quote } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    quote: "WBLM has only had 3 voice guys in 41 years. So when we do a search for a new voice for this heritage station..it's less a search and more like the US Supreme Court nomination process. This time was easy. When we heard Johnny we just KNEW. Little did we know he would also have an amazing work ethic and wonderful bedside manner. The BLIMP has never sounded better and Johnny is a huge reason for that.",
    author: "Herb Ivy",
    company: "P.D - 102.9 WBLM and Regional Operations Manager, New England",
  },
  {
    quote: "When I first heard Johnny Panzarella, my voice search was over. He has a natural talent to make words come to life, with tremendous range. His ability to take direction makes working with Johnny a true pleasure. He's reliable and professional..all with a great personality.",
    author: "Jason Barker",
    company: "Writer/Producer, HHL Advertising",
  },
  {
    quote: "Johnny has been our imaging voice since day one, and we've been on the air over 2 years now. I cannot imagine another voice as \"the voice\" of our station. I've had plenty of people offer their services but we would not consider switching from Johnny. He's perfect for our station and so easy to work with.",
    author: "John Dixon",
    company: "Program Director, 92.1 and 102.1 The City",
  },
  {
    quote: "Johnny Panzarella is extremely easy to work with and always has a positive attitude. He delivers precise VO on time every time. A real pleasure to work with.",
    author: "Garrison Schott",
    company: "On-Air Promotions Editor, Root Sports Rocky Mountain",
  },
  {
    quote: "It's a pleasure to work with Johnny. When I am in a pinch to get promo spots done, or in need of a quick track, he has been there. He's very professional and knows what it takes to get the job done.",
    author: "Justine Andrews",
    company: "News Producer, Sinclair Broadcasting",
  },
  {
    quote: "Johnny has a voice that really cuts through the radio: smooth, consistent delivery. Great to work with and the ratings on our classic rocker went up as soon as we got him on board.",
    author: "Brandon Blakeney",
    company: "Program Director, WXRR",
  },
  {
    quote: "Let's face it, we know there are only so many powerful voices in the industry..period. And some of those are so hard to work with they take the joy out of producing. And then there's Johnny Panzarella. One of the easiest to work with voice actors I've had the privilege to produce in 20 years..with amazing range, texture and seriously impressive pipes. Zero contract remorse, 100% product improvement and absolutely no voice actor attitude.",
    author: "Zach \"Sheesh\" Gilltrap",
    company: "Creative Service & Commercial Production Director, ESPN Radio Denver",
  },
  {
    quote: "Seems like there are millions of voice guys out there trying to make a buck, but there's a reason Johnny is a massive success. He delivers everything we could ever ask for: National sound, fast turnaround, and easy to work with. And he brings it all every single time.",
    author: "Jeff Hayes",
    company: "President and Creative Director, Capstone Productions",
  },
];

export const Testimonials = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="testimonials" className="py-20 bg-secondary/30">
      <div 
        ref={ref}
        className={cn(
          "container mx-auto px-6 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}
      >
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-[family-name:var(--font-display)]">
            TESTIMONIALS
          </h2>
          <p className="text-muted-foreground italic max-w-2xl mx-auto">
            My Mom always told me not to say anything nice about myself..she said let other people do it. Here's what some of those other people had to say…
          </p>
          <div className="w-16 h-1 bg-primary mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="bg-card border-border p-6 relative"
            >
              <Quote className="w-8 h-8 text-primary/30 absolute top-4 right-4" />
              <blockquote className="text-foreground/90 mb-4 italic text-sm leading-relaxed">
                "{testimonial.quote}"
              </blockquote>
              <div className="border-t border-border pt-4">
                <p className="font-medium text-sm">{testimonial.author}</p>
                <p className="text-xs text-muted-foreground">{testimonial.company}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
