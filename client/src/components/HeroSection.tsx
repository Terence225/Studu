import SearchBar from "./SearchBar";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Shield, DollarSign } from "lucide-react";
import heroImage from "@assets/generated_images/Student_residence_hero_image_9e944a28.png";

export default function HeroSection() {
  return (
    <section className="relative min-h-[600px] flex items-center">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="text-center mb-8">
          <h1 className="font-accent font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-4">
            Find Verified Student Accommodation
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-2">
            from Just R19.99/month
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-8">
          <SearchBar />
        </div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          <div className="flex items-center gap-2 text-white">
            <CheckCircle2 className="w-5 h-5 text-green-400" />
            <span className="text-sm md:text-base font-medium">1,200+ Verified Listings</span>
          </div>
          <div className="flex items-center gap-2 text-white">
            <Shield className="w-5 h-5 text-blue-400" />
            <span className="text-sm md:text-base font-medium">NSFAS Approved Options</span>
          </div>
          <div className="flex items-center gap-2 text-white">
            <DollarSign className="w-5 h-5 text-yellow-400" />
            <span className="text-sm md:text-base font-medium">From R19.99/month</span>
          </div>
        </div>
      </div>
    </section>
  );
}
