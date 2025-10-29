import PropertyCard from '../PropertyCard';
import singleRoomImage from '@assets/generated_images/Single_room_property_listing_f2ef9d31.png';

export default function PropertyCardExample() {
  return (
    <div className="max-w-sm">
      <PropertyCard
        id="1"
        title="Modern Single Room near Wits"
        price={3500}
        location="Braamfontein"
        university="Wits University"
        distance="1.2km"
        image={singleRoomImage}
        amenities={["wifi", "furnished", "security", "electricity"]}
        nsfasApproved={true}
        featured={true}
      />
    </div>
  );
}
