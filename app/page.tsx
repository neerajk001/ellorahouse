import { Hero } from "@/components/sections/hero";
import { Trust } from "@/components/sections/trust";
import { About } from "@/components/sections/about";
import { Rooms } from "@/components/sections/rooms";
import { Amenities } from "@/components/sections/amenities";
import { Gallery } from "@/components/sections/gallery";
import { Nearby } from "@/components/sections/nearby";
import { Testimonials } from "@/components/sections/testimonials";
import { Cta } from "@/components/sections/cta";

export default function Home() {
  return (
    <main>
      <Hero />
      <Trust />
      <About />
      <Rooms />
      <Amenities />
      <Gallery />
      <Nearby />
      <Testimonials />
      <Cta />
    </main>
  );
}
