import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

interface PricingCardProps {
  title: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
  ctaText: string;
  onSelect: () => void;
}

export default function PricingCard({
  title,
  price,
  period,
  description,
  features,
  popular,
  ctaText,
  onSelect,
}: PricingCardProps) {
  return (
    <Card className={`hover-elevate transition-all ${popular ? 'border-primary shadow-lg' : ''}`}>
      <CardHeader>
        {popular && (
          <Badge className="w-fit mb-2">Most Popular</Badge>
        )}
        <CardTitle className="text-2xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
        <div className="mt-4">
          <span className="text-4xl font-bold">R{price}</span>
          <span className="text-muted-foreground">/{period}</span>
        </div>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button 
          onClick={onSelect} 
          className="w-full" 
          variant={popular ? "default" : "outline"}
          data-testid={`button-select-${title.toLowerCase().replace(/\s+/g, '-')}`}
        >
          {ctaText}
        </Button>
      </CardFooter>
    </Card>
  );
}
