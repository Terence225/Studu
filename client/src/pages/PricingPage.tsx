import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PricingCard from "@/components/PricingCard";

const pricingPlans = [
  {
    title: "Student Basic",
    price: 0,
    period: "forever",
    description: "Get started with essential features",
    features: [
      "Browse all listings",
      "Save up to 5 properties",
      "Basic search filters",
      "Contact landlords",
      "View property details",
    ],
    popular: false,
    ctaText: "Sign Up Free",
  },
  {
    title: "Student Premium",
    price: 19.99,
    period: "month",
    description: "Perfect for students seeking the best accommodation",
    features: [
      "Everything in Basic",
      "Save unlimited properties",
      "Advanced search filters",
      "Priority support",
      "No advertisements",
      "Early access to new listings",
      "Application tracking",
    ],
    popular: true,
    ctaText: "Start Premium",
  },
  {
    title: "Landlord Premium",
    price: 49.99,
    period: "month",
    description: "For property owners and managers",
    features: [
      "Unlimited property listings",
      "Featured in search results",
      "Priority placement",
      "Detailed analytics",
      "Applicant management",
      "Direct messaging",
      "Premium support",
      "Verified landlord badge",
    ],
    popular: false,
    ctaText: "List Properties",
  },
];

export default function PricingPage() {
  const handleSelectPlan = (planTitle: string) => {
    console.log(`Selected plan: ${planTitle}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="font-accent font-bold text-4xl md:text-5xl mb-4">
                Simple, Transparent Pricing
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Choose the plan that works best for you. No hidden fees, cancel anytime.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {pricingPlans.map((plan, index) => (
                <PricingCard
                  key={index}
                  {...plan}
                  onSelect={() => handleSelectPlan(plan.title)}
                />
              ))}
            </div>

            <div className="mt-16 text-center">
              <h3 className="font-semibold text-xl mb-4">All plans include:</h3>
              <div className="flex flex-wrap justify-center gap-4 text-muted-foreground">
                <span>✓ Verified listings</span>
                <span>✓ Secure messaging</span>
                <span>✓ Mobile access</span>
                <span>✓ NSFAS filtering</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
