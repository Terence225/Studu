import { Button } from "@/components/ui/button";
import { Building2, TrendingUp, Users, Clock } from "lucide-react";
import landlordImage from "@assets/generated_images/Landlord_CTA_section_image_7d614013.png";

const features = [
  {
    icon: Building2,
    text: "List unlimited properties",
  },
  {
    icon: Users,
    text: "Reach thousands of students",
  },
  {
    icon: TrendingUp,
    text: "Boost your visibility",
  },
  {
    icon: Clock,
    text: "Manage bookings easily",
  },
];

export default function LandlordCTA() {
  const handleListProperty = () => {
    console.log("List property clicked");
  };

  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-accent font-bold text-3xl md:text-4xl mb-4">
              Are You a Landlord?
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              List your student accommodation and connect with verified students looking for quality housing. 
              Join hundreds of landlords already using our platform.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-medium">{feature.text}</span>
                </div>
              ))}
            </div>

            <Button 
              size="lg" 
              onClick={handleListProperty}
              data-testid="button-list-property"
            >
              List Your Property Now
            </Button>
          </div>

          <div className="relative">
            <img 
              src={landlordImage} 
              alt="Landlord" 
              className="rounded-lg shadow-lg w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
