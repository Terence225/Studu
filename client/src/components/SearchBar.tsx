import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";
import { useState } from "react";

export default function SearchBar() {
  const [location, setLocation] = useState("");
  const [university, setUniversity] = useState("");
  const [propertyType, setPropertyType] = useState("");

  const handleSearch = () => {
    console.log("Search triggered:", { location, university, propertyType });
  };

  return (
    <div className="bg-card/95 backdrop-blur rounded-lg border border-card-border p-6 shadow-lg">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Location</label>
          <Select value={location} onValueChange={setLocation}>
            <SelectTrigger data-testid="select-location">
              <SelectValue placeholder="Select location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="johannesburg">Johannesburg</SelectItem>
              <SelectItem value="cape-town">Cape Town</SelectItem>
              <SelectItem value="pretoria">Pretoria</SelectItem>
              <SelectItem value="durban">Durban</SelectItem>
              <SelectItem value="stellenbosch">Stellenbosch</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">University</label>
          <Select value={university} onValueChange={setUniversity}>
            <SelectTrigger data-testid="select-university">
              <SelectValue placeholder="Select university" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="wits">University of the Witwatersrand</SelectItem>
              <SelectItem value="uct">University of Cape Town</SelectItem>
              <SelectItem value="up">University of Pretoria</SelectItem>
              <SelectItem value="stellenbosch">Stellenbosch University</SelectItem>
              <SelectItem value="ukzn">University of KwaZulu-Natal</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">Property Type</label>
          <Select value={propertyType} onValueChange={setPropertyType}>
            <SelectTrigger data-testid="select-property-type">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="single">Single Room</SelectItem>
              <SelectItem value="shared">Shared Room</SelectItem>
              <SelectItem value="apartment">Apartment</SelectItem>
              <SelectItem value="studio">Studio</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button 
        onClick={handleSearch} 
        className="w-full" 
        size="lg"
        data-testid="button-search"
      >
        <Search className="w-4 h-4 mr-2" />
        Search Accommodation
      </Button>
    </div>
  );
}
