import { MapPin, Phone, Clock, ExternalLink, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

// Exact Google Maps Plus Code & query for ISKCON Mahendranagar
const GOOGLE_MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=ISKCON+Mahendranagar+temple,+X59V%2BM59,+Bhimdatta+10400,+Nepal&t=&z=16&ie=UTF8&iwloc=&output=embed";

const GOOGLE_MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=ISKCON+Mahendranagar+temple+X59V%2BM59+Bhimdatta+Nepal";

export function TempleMapCard() {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#E2D6C3] bg-white shadow-xs">
      <div className="grid lg:grid-cols-12">
        {/* Left: Temple Address, Hours & Contact Details (5 cols) */}
        <div className="flex flex-col justify-between space-y-6 p-6 lg:col-span-5">
          <div className="space-y-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#E06D1B]">
                Find Us
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#2C221E]">
                Temple Location &amp; Contact
              </h2>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F4EFE6] text-[#E06D1B]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-semibold text-[#2C221E]">Address</p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    ISKCON Mahendranagar (X59V+M59)
                    <br />
                    Bhimdatta Municipality, Mahendranagar 10400
                    <br />
                    Kanchanpur, Sudurpashchim Province, Nepal
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F4EFE6] text-[#E06D1B]">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-semibold text-[#2C221E]">Temple Darshan Hours</p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Morning: 4:30 AM – 1:00 PM
                    <br />
                    Evening: 4:00 PM – 8:30 PM (Open Daily)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F4EFE6] text-[#E06D1B]">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-semibold text-[#2C221E]">Temple Office &amp; Inquiries</p>
                  <p className="text-xs text-muted-foreground">+977 976-6431727</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 border-t border-[#E2D6C3] pt-4">
            <Button
              render={
                <a
                  href={GOOGLE_MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              nativeButton={false}
              className="w-full bg-[#E06D1B] text-white hover:bg-[#c95e14] sm:w-auto"
            >
              <Navigation className="mr-2 h-4 w-4" />
              Get Directions on Google Maps
              <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {/* Right: Interactive Embedded Google Map (7 cols) */}
        <div className="relative min-h-[340px] w-full border-t border-[#E2D6C3] bg-[#F4EFE6] lg:col-span-7 lg:min-h-[420px] lg:border-l lg:border-t-0">
          <iframe
            title="ISKCON Mahendranagar Google Map Location"
            src={GOOGLE_MAPS_EMBED_URL}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}