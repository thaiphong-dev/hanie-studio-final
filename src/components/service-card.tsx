import Image from "next/image";
import React from "react";
import Link from "next/link";
import { useStore } from "@/stores/useStore";
import { ServiceCategory } from "@/types";
import { formatCurrency, formatDuration, translations } from "@/lib/utils";
import { Button } from "@mui/material";

interface ServiceCardProps {
  id: string;
  name: { en: string; vi: string };
  description: { en: string; vi: string };
  image?: string;
  price: { min: number; max?: number };
  duration: number;
  category: ServiceCategory;
  popular?: boolean;
}
const ServiceCard = ({
  category,
  description,
  duration,
  id,
  name,
  price,
  image,
  popular,
}: ServiceCardProps) => {
  const { language } = useStore();
  const t = translations.common;
  return (
    <div
      className="group bg-background border  rounded-lg overflow-hidden shadow-sm transition-all hover:shadow-md relative flex
      flex-col justify-between pb-6"
    >
      <div>
        <div className="aspect-[4/3] relative">
          {image && (
            <Image
              src={image || "/images/placeholder.jpg"}
              alt={name[language]}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
          {popular && (
            <div className="absolute top-4 right-4 bg-accent text-accent-foreground text-xs font-medium py-1 px-2 rounded">
              {t.popular[language]}
            </div>
          )}
        </div>
        <div className="p-6 pb-0">
          <h3 className="heading-sm mb-2">{name[language]}</h3>
          <p className="text-muted-foreground mb-4 line-clamp-2">
            {description[language]}
          </p>
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="font-medium">
                {price.max
                  ? `${formatCurrency(price.min)} - ${formatCurrency(
                      price.max
                    )}`
                  : formatCurrency(price.min)}
              </p>
              <p className="text-sm text-muted-foreground">
                {formatDuration(duration, language)}
              </p>
            </div>
            <div className="bg-secondary text-xs font-medium py-1 px-2 rounded capitalize">
              {category === "eyelash"
                ? t.eyelashExtensions[language]
                : category === "nails"
                ? t.nailServices[language]
                : t.eyebrowStyling[language]}
            </div>
          </div>
        </div>
      </div>
      <div className="px-6">
        <Button variant="contained" size="medium" className="w-full">
          <Link href={`/booking?service=${id}`}>
            {language === "en" ? "Book Now" : "Đặt Lịch Ngay"}
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default ServiceCard;
