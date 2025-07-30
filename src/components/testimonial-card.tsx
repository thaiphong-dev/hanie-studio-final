import { useStore } from "@/stores/useStore";
import React from "react";

interface Testimonial {
  comment: { en: string; vi: string };
  name?: { en: string; vi: string };
  shortName?: { en: string; vi: string };
}
const TestimonialCard = ({ comment, shortName, name }: Testimonial) => {
  const { language } = useStore();

  return (
    <div className="relative bg-background border  rounded-lg p-6 shadow-sm hover:shadow-md transition-all hover:translate-y-[-5px]">
      <div className="flex items-center gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="#e8c468"
            stroke="none"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        ))}
      </div>
      <p className="body-base mb-6 italic">{comment[language]}</p>
      <div className="flex items-center gap-3 absolute bottom-[6px]">
        <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
          <span className="font-medium text-sm">{shortName?.[language]}</span>
        </div>
        <div>
          <p className="font-medium">{name?.[language]}</p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
