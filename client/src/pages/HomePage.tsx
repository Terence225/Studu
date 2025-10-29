import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import PropertyGrid from "@/components/PropertyGrid";
import LandlordCTA from "@/components/LandlordCTA";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import singleRoomImage from "@assets/generated_images/Single_room_property_listing_f2ef9d31.png";
import apartmentImage from "@assets/generated_images/Apartment_living_area_listing_e7aa459e.png";
import sharedRoomImage from "@assets/generated_images/Shared_room_listing_image_6bf965dd.png";

//todo: remove mock functionality - these are mock properties for design prototype
const featuredProperties = [
  {
    id: "1",
    title: "Modern Single Room near Wits",
    price: 3500,
    location: "Braamfontein",
    university: "Wits University",
    distance: "1.2km",
    image: singleRoomImage,
    amenities: ["wifi", "furnished", "security", "electricity"],
    nsfasApproved: true,
    featured: true,
  },
  {
    id: "2",
    title: "Spacious 2-Bed Apartment",
    price: 6500,
    location: "Rondebosch",
    university: "UCT",
    distance: "800m",
    image: apartmentImage,
    amenities: ["wifi", "furnished", "security"],
    nsfasApproved: false,
    featured: true,
  },
  {
    id: "3",
    title: "Affordable Shared Room",
    price: 2200,
    location: "Hatfield",
    university: "University of Pretoria",
    distance: "1.5km",
    image: sharedRoomImage,
    amenities: ["wifi", "furnished"],
    nsfasApproved: true,
    featured: false,
  },
  {
    id: "4",
    title: "Cozy Studio Apartment",
    price: 4200,
    location: "Stellenbosch Central",
    university: "Stellenbosch University",
    distance: "500m",
    image: singleRoomImage,
    amenities: ["wifi", "furnished", "security", "electricity"],
    nsfasApproved: true,
    featured: true,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <HowItWorks />
        
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-accent font-bold text-3xl md:text-4xl mb-4">
                Featured Properties
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Handpicked accommodation options for students
              </p>
            </div>
            <PropertyGrid properties={featuredProperties} />
          </div>
        </section>

        <LandlordCTA />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
