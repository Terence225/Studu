import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Eye, Send } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "1",
    title: "Search",
    description: "Browse verified student accommodation near your university with advanced filters",
  },
  {
    icon: Eye,
    number: "2",
    title: "View Details",
    description: "Explore photos, amenities, prices, and reviews from fellow students",
  },
  {
    icon: Send,
    number: "3",
    title: "Apply",
    description: "Contact landlords directly or apply online with your student documents",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-accent font-bold text-3xl md:text-4xl mb-4">How It Works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Finding your perfect student accommodation is simple and secure
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="hover-elevate transition-all" data-testid={`card-step-${index + 1}`}>
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                    {step.number}
                  </div>
                  <CardTitle className="text-xl">{step.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{step.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
