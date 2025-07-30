import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Typography, Box, Grid } from "@mui/material";
import { useStore } from "@/stores/useStore";
import { translations } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import ServiceCard from "@/components/service-card";
import { useCategory } from "@/hooks/useCategory";
import { useService } from "@/hooks/useServices";
import { Button } from "@/components/common/button";
import { Service, Category } from "@/types";

export default function ServicesPage() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") as string;
  const { selectedCategory, setSelectedCategory, language } = useStore() as {
    selectedCategory: string;
    setSelectedCategory: (category: string) => void;
    language: "en" | "vi";
  };

  const t = translations.common;
  const { data: categories } = useCategory();
  const { data: services, isLoading } = useService(selectedCategory);

  useEffect(() => {
    console.log({
      categories,
      services,
      selectedCategory,
    });
  }, [categories, services, selectedCategory]);

  // Set the category from URL params if available
  useEffect(() => {
    if (categoryParam && categories?.data) {
      // Check if the category param exists in the actual categories from API
      const categoryExists = categories.data.some((category: Category) => 
        category.code === categoryParam
      );
      if (categoryExists) {
        setSelectedCategory(categoryParam);
      }
    }
  }, [categoryParam, setSelectedCategory, categories]);

  // Ensure we have a valid selected category when categories load
  useEffect(() => {
    if (categories?.data && categories.data.length > 0) {
      // If selectedCategory is "all" or not in the available categories, set to first category
      const categoryExists = categories.data.some((category: Category) => 
        category.code === selectedCategory
      );
      if (!categoryExists && selectedCategory !== "all") {
        setSelectedCategory(categories.data[0].code);
      }
    }
  }, [categories, selectedCategory, setSelectedCategory]);

  // Create a map of category names for easy lookup
  const categoryMap = categories?.data?.reduce((acc: Record<string, Record<string, string>>, category: Category) => {
    acc[category.id] = category.name;
    return acc;
  }, {}) || {};



  return (
    <Box className="flex flex-col min-h-screen">
      <main className="flex-grow pt-24 bg-background text-foreground">
        {/* Hero Section */}
        <Box className="relative py-20">
          <Box className="absolute inset-0 z-0">
            <Image
              src="/images/hero.jpg"
              alt={language === "en" ? "Our Services" : "Dịch Vụ Của Chúng Tôi"}
              fill
              className="object-cover object-center brightness-[0.85]"
              priority
            />
          </Box>

          <Box className="container-custom relative z-10">
            <Box className="max-w-2xl">
              <Typography variant="h3" className="text-white mb-6">
                {language === "en" ? "Our Services" : "Dịch Vụ Của Chúng Tôi"}
              </Typography>
              <Typography variant="h5" className="text-white/90 mb-8">
                {language === "en"
                  ? "Discover our range of premium beauty services designed to enhance your natural beauty and boost your confidence."
                  : "Khám phá các dịch vụ làm đẹp cao cấp của chúng tôi được thiết kế để nâng cao vẻ đẹp tự nhiên và tăng sự tự tin của bạn."}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Category Filter */}
        <Box className="py-10 border-b ">
          <Box className="container-custom">
            
            
            <Box className="flex flex-wrap gap-4 justify-center">
              <Button
                variant={selectedCategory === "all" ? "default" : "outlined"}
                onClick={() => setSelectedCategory("all")}
                className={selectedCategory === "all" ? "bg-primary text-primary-foreground" : ""}
                sx={{
                  backgroundColor: selectedCategory === "all" ? 'primary.main' : 'transparent',
                  color: selectedCategory === "all" ? 'primary.contrastText' : 'text.primary',
                  borderColor: selectedCategory === "all" ? 'primary.main' : 'divider',
                  fontWeight: selectedCategory === "all" ? 'bold' : 'normal',
                 
                }}
              >
                {t.allServices[language]}
              </Button>
              
              {/* Dynamically generate category filter buttons from API data */}
              {categories?.data?.map((category: Category) => {
                const categoryName = category.name[language] || category.name.en || category.name.vi || category.code;
                const isSelected = selectedCategory === category.code;
                
                return (
                  <Button
                    key={category.code}
                    variant={isSelected ? "default" : "outlined"}
                    onClick={() => setSelectedCategory(category.code)}
                    sx={{
                      backgroundColor: isSelected ? 'primary.main' : 'transparent',
                      color: isSelected ? 'primary.contrastText' : 'text.primary',
                      borderColor: isSelected ? 'primary.main' : 'divider',
                      fontWeight: isSelected ? 'bold' : 'normal',
                     
                    }}
                  >
                    {categoryName}
                 
                  </Button>
                );
              })}
            </Box>
          </Box>
        </Box>

        {/* Services List */}
        <Box className="py-16">
          <Box className="container-custom">
            {isLoading ? (
              <Box className="text-center py-20">
                <Typography variant="h6">{t.loading[language]}</Typography>
              </Box>
            ) : services && services?.data?.length > 0 ? (
              <Grid container spacing={3}>
                {services?.data?.map((service: Service) => (
                  <Grid item xs={12} md={6} lg={4} key={service.id}>
                    <ServiceCard
                      service={service}
                      categoryName={categoryMap[service.category_id]}
                    />
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Box className="text-center py-20">
                <Typography variant="h6">{t.noResults[language]}</Typography>
              </Box>
            )}
          </Box>
        </Box>

        {/* CTA Section */}
        <Box className="py-20 bg-accent/10">
          <Box className="container-custom">
            <Box className="text-center max-w-3xl mx-auto">
              <Typography variant="h4" className="mb-6 text-accent">
                {language === "en"
                  ? "Ready to Experience Our Services?"
                  : "Sẵn Sàng Trải Nghiệm Dịch Vụ Của Chúng Tôi?"}
              </Typography>
              <Typography variant="h6" className="mb-8">
                {language === "en"
                  ? "Book your appointment today and let our team of professionals take care of your beauty needs."
                  : "Đặt lịch hẹn ngay hôm nay và để đội ngũ chuyên gia của chúng tôi chăm sóc nhu cầu làm đẹp của bạn."}
              </Typography>
              <Button variant="default" component={Link} href="/booking">
                {language === "en" ? "Book Your Appointment" : "Đặt Lịch Hẹn"}
              </Button>
            </Box>
          </Box>
        </Box>
      </main>
    </Box>
  );
}


