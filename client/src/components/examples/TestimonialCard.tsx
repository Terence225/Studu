import TestimonialCard from '../TestimonialCard';
import avatar1 from '@assets/generated_images/Female_student_testimonial_avatar_37649c0c.png';

export default function TestimonialCardExample() {
  return (
    <div className="max-w-md">
      <TestimonialCard
        name="Thandi Mkhize"
        university="Wits University"
        avatar={avatar1}
        rating={5}
        text="Found my perfect accommodation in just 2 days! The platform is so easy to use and all listings are verified. Highly recommend!"
      />
    </div>
  );
}
