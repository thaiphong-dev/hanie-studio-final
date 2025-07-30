import Image from "next/image";
import React from "react";
import Link from "next/link";
import { useStore } from "@/stores/useStore";
import { Service } from "@/types";
import { formatCurrency,  translations } from "@/lib/utils";
import { Button } from "@mui/material";

interface ServiceCardProps {
  service: Service;
  categoryName?: Record<string, string>;
}

const ServiceCard = ({ service, categoryName }: ServiceCardProps) => {
  const { language } = useStore();
  const t = translations.common;

  // Get the localized name and description
  const localizedName = service.name[language] || service.name.en || service.name.vi || 'Service';
  const localizedDescription = service.description[language] || service.description.en || service.description.vi || '';
  const localizedCategoryName = categoryName?.[language] || categoryName?.en || categoryName?.vi || 'Service';

  return (
    <div
      className="group bg-background border rounded-lg overflow-hidden shadow-sm transition-all hover:shadow-md relative flex
      flex-col justify-between pb-6"
    >
      <div>
        <div className="aspect-[4/3] relative">
          {service.image && (
            <Image
              src={service.image}
              alt={localizedName}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
          {service.popular && (
            <div className="absolute top-4 right-4 bg-accent text-accent-foreground text-xs font-medium py-1 px-2 rounded">
              {t.popular[language]}
            </div>
          )}
        </div>
        <div className="p-6 pb-0">
          <h3 className="heading-sm mb-2">{localizedName}</h3>
          <p className="text-muted-foreground mb-4 line-clamp-2">
            {localizedDescription}
          </p>
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="font-medium">
                {service.price_max
                  ? `${formatCurrency(service.price_min)} - ${formatCurrency(service.price_max)}`
                  : formatCurrency(service.price_min)}
              </p>
              {/* <p className="text-sm text-muted-foreground">
                {formatDuration(service.duration, language)}
              </p> */}
            </div>
            <div className="bg-secondary text-xs font-medium py-1 px-2 rounded capitalize">
              {localizedCategoryName}
            </div>
          </div>
        </div>
      </div>
      <div className="px-6">
        <Button variant="contained" size="medium" className="w-full">
          <Link href={`/booking?service=${service.id}`}>
            {language === "en" ? "Book Now" : "Đặt Lịch Ngay"}
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default ServiceCard;
