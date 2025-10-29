import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, MapPin, Wifi, Home, Shield, Zap } from "lucide-react";
import { useState } from "react";

interface PropertyCardProps {
  id: string;
  title: string;
  price: number;
  location: string;
  university: string;
  distance: string;
  image: string;
  amenities: string[];
  nsfasApproved?: boolean;
  featured?: boolean;
}

const amenityIcons: Record<string, any> = {
  wifi: Wifi,
  furnished: Home,
  security: Shield,
  electricity: Zap,
};

export default function PropertyCard({
  id,
  title,
  price,
  location,
  university,
  distance,
  image,
  amenities,
  nsfasApproved,
  featured,
}: PropertyCardProps) {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(!saved);
    console.log(`Property ${id} ${!saved ? 'saved' : 'unsaved'}`);
  };

  const handleViewDetails = () => {
    console.log(`Viewing property ${id}`);
  };

  return (
    <Card className="hover-elevate transition-all overflow-hidden" data-testid={`card-property-${id}`}>
      <div className="relative">
        <img 
          src={image} 
          alt={title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 right-3 flex gap-2">
          {nsfasApproved && (
            <Badge className="bg-green-600 text-white border-green-700">NSFAS</Badge>
          )}
          {featured && (
            <Badge className="bg-yellow-600 text-white border-yellow-700">Featured</Badge>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          className={`absolute top-3 left-3 bg-background/80 backdrop-blur hover:bg-background/90 ${
            saved ? 'text-red-500' : ''
          }`}
          onClick={handleSave}
          data-testid={`button-save-${id}`}
        >
          <Heart className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} />
        </Button>
      </div>

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-lg line-clamp-1">{title}</h3>
          <div className="text-right">
            <div className="font-bold text-xl text-primary">R{price.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground">per month</div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pb-4">
        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
          <MapPin className="w-4 h-4" />
          <span className="line-clamp-1">{distance} from {university}</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {amenities.slice(0, 4).map((amenity, index) => {
            const Icon = amenityIcons[amenity.toLowerCase()] || Home;
            return (
              <div key={index} className="flex items-center gap-1 text-xs text-muted-foreground">
                <Icon className="w-3 h-3" />
                <span className="capitalize">{amenity}</span>
              </div>
            );
          })}
        </div>
      </CardContent>

      <CardFooter>
        <Button 
          onClick={handleViewDetails} 
          className="w-full"
          data-testid={`button-view-${id}`}
        >
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
}
