import TestimonialCard from "./TestimonialCard";
import avatar1 from "@assets/generated_images/Female_student_testimonial_avatar_37649c0c.png";
import avatar2 from "@assets/generated_images/Male_student_testimonial_avatar_72d12e0d.png";
import avatar3 from "@assets/generated_images/Student_testimonial_avatar_3_4a1e935f.png";

const testimonials = [
  {
    name: "Thandi Mkhize",
    university: "Wits University",
    avatar: avatar1,
    rating: 5,
    text: "Found my perfect accommodation in just 2 days! The platform is so easy to use and all listings are verified. Highly recommend!",
  },
  {
    name: "Sipho Ndlovu",
    university: "University of Pretoria",
    avatar: avatar2,
    rating: 5,
    text: "As a first-year student, I was worried about finding safe accommodation. StudyStay made it stress-free and affordable!",
  },
  {
    name: "Lerato Mokoena",
    university: "UCT",
    avatar: avatar3,
    rating: 4,
    text: "Great selection of NSFAS-approved properties. The landlord response time was really quick. Very satisfied!",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-accent font-bold text-3xl md:text-4xl mb-4">
            What Students Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied students who found their perfect accommodation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
