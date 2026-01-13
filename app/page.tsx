import LandingCarrousel from "./components/ui/LandingCarousel";
import LandingCarousel2 from "./components/ui/LandingCarousel2";

export default function Home() {
  return (
    <div className="bg-[#0b1220]">
      <h1 className="text-2xl font-bold ml-6 mb-1 mt-4">Terror</h1>
      <LandingCarrousel query="Terror" max={9} />

      <h1 className="text-2xl font-bold ml-6 mb-1 mt-4">Harry Potter</h1>
      <LandingCarousel2 query="Harry Potter" max={10} />

      <h1 className="text-2xl font-bold ml-6 mb-1 mt-4">Edgar Allan Poe</h1>
      <LandingCarousel2 query="Edgar Allan Poe" max={10} />

      <h1 className="text-2xl font-bold ml-6 mb-1 mt-4">Stephen King</h1>
      <LandingCarousel2 query="Stephen King" max={10} />
    </div>
  );
}
