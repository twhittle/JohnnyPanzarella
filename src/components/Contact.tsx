import { Mail, Phone, MapPin } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";
import atlasLogo from "@/assets/atlas-logo.png";

export const Contact = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="contact" className="py-20">
      <div
        ref={ref}
        className={cn(
          "container mx-auto px-6 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}
      >
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-[family-name:var(--font-display)]">
            CONTACT JOHNNY
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-6" />

          <div className="flex items-start justify-between max-w-xl mx-auto mb-6 gap-4">
            <div className="text-left text-muted-foreground">
              <p className="font-medium text-foreground mb-2">
                Johnny Panzarella is represented by Atlas Talent Agency
              </p>
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <p>15 E. 32nd Street</p>
                  <p>New York, NY 10016</p>
                  <p>Phone: 212.730.4500</p>
                  <p>Agent Email Addresses:</p>
                  <p>
                    <a
                      href="mailto:jonn@atlastalent.com"
                      className="hover:text-primary transition-colors"
                    >
                      jonn@atlastalent.com
                    </a>{" "}
                    or{" "}
                    <a
                      href="mailto:lisa@atlastalent.com"
                      className="hover:text-primary transition-colors"
                    >
                      lisa@atlastalent.com
                    </a>
                  </p>
                </div>
                <div>
                  <p>8721 Sunset Blvd.</p>
                  <p>West Hollywood, CA 90069</p>
                  <p>Phone: 310.324.9800</p>
                  <p>Agent Email Addresses:</p>
                  <p>
                    <a
                      href="mailto:heather@atlastalent.com"
                      className="hover:text-primary transition-colors"
                    >
                      heather@atlastalent.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
            <img
              src={atlasLogo}
              alt="Atlas Talent Agency"
              className="w-24 h-auto flex-shrink-0"
            />
          </div>

          <p className="text-muted-foreground max-w-xl mx-auto">
            Ready to bring your project to life? Get in touch for bookings,
            quotes, or just to say hello.
          </p>
        </div>

        <div className="flex justify-center">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium mb-1">Email</h3>
                <a
                  href="mailto:johnny@johnnypanzarella.com"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  johnny@johnnypanzarella.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium mb-1">Phone</h3>
                <p className="text-muted-foreground">Available upon request</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium mb-1">Studio</h3>
                <p className="text-muted-foreground">
                  Professional home studio
                  <br />
                  Source-Connect & ISDN available
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
