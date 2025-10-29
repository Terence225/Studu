import PropertyCard from "./PropertyCard";

interface Property {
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

interface PropertyGridProps {
  properties: Property[];
}

export default function PropertyGrid({ properties }: PropertyGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {properties.map((property) => (
        <PropertyCard key={property.id} {...property} />
      ))}
    </div>
  );
}
