import { useStore } from "@/stores/useStore";
import Image from "next/image";
import React from "react";
import Link from "next/link";
import { Button } from "@mui/material";

interface Service {
  title: { en: string; vi: string };
  description: { en: string; vi: string };
  buttonTitle: { en: string; vi: string };
  link: string;
}
const ServicePreviewCard = ({
  buttonTitle,
  description,
  title,
  link,
}: Service) => {
  const { language } = useStore();

  return (
    <div className="group relative overflow-hidden rounded-lg">
      <div className="aspect-[4/5] relative">
        <Image
          src={link}
          alt={title[language]}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="heading-sm text-white mb-2">{title[language]}</h3>
        <p className="text-white/80 mb-4">{description[language]}</p>
        <Button
          variant="contained"
          size="small"
          className="transition-all hover:scale-105 cursor-pointer"
        >
          <Link href="/services?category=eyelash">{buttonTitle[language]}</Link>
        </Button>
      </div>
    </div>
  );
};

export default ServicePreviewCard;
