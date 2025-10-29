import PricingCard from '../PricingCard';

export default function PricingCardExample() {
  return (
    <div className="max-w-sm">
      <PricingCard
        title="Student Premium"
        price={19.99}
        period="month"
        description="Perfect for students seeking the best accommodation"
        features={[
          "Unlimited property searches",
          "Save unlimited listings",
          "Priority support",
          "No advertisements",
          "Early access to new listings",
        ]}
        popular={true}
        ctaText="Get Started"
        onSelect={() => console.log("Student Premium selected")}
      />
    </div>
  );
}
