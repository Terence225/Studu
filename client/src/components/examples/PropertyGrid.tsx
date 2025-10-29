import PropertyGrid from '../PropertyGrid';
import singleRoomImage from '@assets/generated_images/Single_room_property_listing_f2ef9d31.png';
import apartmentImage from '@assets/generated_images/Apartment_living_area_listing_e7aa459e.png';
import sharedRoomImage from '@assets/generated_images/Shared_room_listing_image_6bf965dd.png';

export default function PropertyGridExample() {
  const mockProperties = [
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
      featured: false,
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
  ];

  return <PropertyGrid properties={mockProperties} />;
}
