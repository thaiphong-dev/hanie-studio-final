import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Button,
  Typography,
  Box,
  Tabs,
  Tab,
  Container,
  Paper,
} from "@mui/material";
import { gallery } from "@/data/gallery";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
  Autoplay,
  EffectCoverflow,
  EffectFade,
} from "swiper/modules";
import { useTranslations } from "@/hooks/use-translations";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import "swiper/css/effect-fade";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`gallery-tabpanel-${index}`}
      aria-labelledby={`gallery-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

export default function GalleryPage() {
  const { t, locale } = useTranslations();
  const [mounted, setMounted] = useState(false);
  const [tabValue, setTabValue] = useState(0);

  // Client-side only
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const nailsGallery = gallery.filter((item) => item.category === "nails");
  const eyelashGallery = gallery.filter((item) => item.category === "eyelash");
  const eyebrowGallery = gallery.filter((item) => item.category === "eyebrow");

  // Featured items (first 6)
  const featuredGallery = [
    ...nailsGallery.slice(0, 2),
    ...eyelashGallery.slice(0, 2),
    ...eyebrowGallery.slice(0, 2),
  ];

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  return (
    <Box className="flex flex-col min-h-screen">
      <main className="flex-grow pt-24 bg-background text-foreground">
        {/* Hero Section */}
        <Box className="relative py-20">
          <Box className="absolute inset-0 z-0">
            <Image
              src="/images/hero.jpg"
              alt={t("gallery.hero.alt")}
              fill
              className="object-cover object-center brightness-[0.85]"
              priority
            />
          </Box>

          <Box className="relative h-full flex flex-col items-center justify-center text-center px-4">
            <Typography variant="h2" className="text-white mb-4">
              {t("gallery.hero.title")}
            </Typography>
            <Typography variant="h5" className="text-white">
              {t("gallery.hero.subtitle")}
            </Typography>
          </Box>
        </Box>

        {/* Featured Gallery - Horizontal Swiper */}
        <Box className="py-16 px-4">
          <Container>
            <Typography variant="h3" className="text-accent mb-2 text-center">
              {t("gallery.featured.title")}
            </Typography>
            <Typography className="text-foreground text-center mb-10">
              {t("gallery.featured.subtitle")}
            </Typography>

            <Box className="mb-12">
              <Swiper
                modules={[Navigation, Autoplay, Pagination, EffectCoverflow]}
                effect="coverflow"
                grabCursor={true}
                centeredSlides={true}
                slidesPerView={1}
                spaceBetween={30}
                loop={true}
                coverflowEffect={{
                  rotate: 50,
                  stretch: 0,
                  depth: 100,
                  modifier: 1,
                  slideShadows: true,
                }}
                autoplay={{
                  delay: 2000,
                  disableOnInteraction: false,
                }}
                breakpoints={{
                  640: {
                    slidesPerView: 2,
                  },
                  1024: {
                    slidesPerView: 3,
                  },
                }}
                className="mySwiper"
              >
                {featuredGallery.map((item) => (
                  <SwiperSlide key={item.id}>
                    <Paper className="relative h-[400px] rounded-lg overflow-hidden group">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.title[locale as "en" | "vi"]}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <Box className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <Typography
                          variant="h5"
                          className="text-white font-semibold"
                        >
                          {item.title[locale as "en" | "vi"]}
                        </Typography>
                      </Box>
                    </Paper>
                  </SwiperSlide>
                ))}
              </Swiper>
            </Box>
          </Container>
        </Box>

        {/* Gallery Categories */}
        <Box className="py-16 px-4 bg-secondary/50">
          <Container>
            <Box sx={{ width: "100%" }}>
              <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                <Tabs
                  value={tabValue}
                  onChange={handleTabChange}
                  centered
                  aria-label="gallery tabs"
                >
                  <Tab label={t("gallery.categories.nails")} />
                  <Tab label={t("gallery.categories.eyelash")} />
                  <Tab label={t("gallery.categories.eyebrow")} />
                </Tabs>
              </Box>

              {/* Nails Tab Content */}
              <TabPanel value={tabValue} index={0}>
                <Box className="text-center mb-8">
                  <Typography variant="h4" className="text-accent mb-2">
                    {t("gallery.nails.title")}
                  </Typography>
                  <Typography>{t("gallery.nails.subtitle")}</Typography>
                </Box>

                {/* Vertical Swiper for Nails */}
                <Box className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Box className="h-[600px]">
                    <Swiper
                      modules={[Autoplay, Pagination]}
                      direction="vertical"
                      spaceBetween={20}
                      slidesPerView={2}
                      autoplay={{
                        delay: 2000,
                        disableOnInteraction: false,
                      }}
                      className="h-full"
                    >
                      {nailsGallery.map((item) => (
                        <SwiperSlide key={`vertical-${item.id}`}>
                          <Paper className="relative h-[280px] rounded-lg overflow-hidden shadow-lg">
                            <Image
                              src={item.image || "/placeholder.svg"}
                              alt={item.title[locale as "en" | "vi"]}
                              fill
                              className="object-cover"
                            />
                            <Box className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                              <Typography
                                variant="h6"
                                className="text-white font-medium"
                              >
                                {item.title[locale as "en" | "vi"]}
                              </Typography>
                            </Box>
                          </Paper>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </Box>

                  {/* Horizontal Swiper for Nails */}
                  <Box>
                    <Swiper
                      modules={[Navigation, EffectFade, Autoplay]}
                      effect="fade"
                      spaceBetween={0}
                      slidesPerView={1}
                      autoplay={{
                        delay: 4000,
                        disableOnInteraction: false,
                      }}
                      className="h-[600px] rounded-lg overflow-hidden shadow-lg"
                    >
                      {nailsGallery.map((item) => (
                        <SwiperSlide key={`fade-${item.id}`}>
                          <Paper className="relative h-full">
                            <Image
                              src={item.image || "/placeholder.svg"}
                              alt={item.title[locale as "en" | "vi"]}
                              fill
                              className="object-cover"
                            />
                            <Box className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                              <Typography
                                variant="h5"
                                className="text-white font-semibold"
                              >
                                {item.title[locale as "en" | "vi"]}
                              </Typography>
                            </Box>
                          </Paper>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </Box>
                </Box>
              </TabPanel>

              {/* Eyelash Tab Content */}
              <TabPanel value={tabValue} index={1}>
                <Box className="text-center mb-8">
                  <Typography variant="h4" className="text-accent mb-2">
                    {t("gallery.eyelash.title")}
                  </Typography>
                  <Typography>{t("gallery.eyelash.subtitle")}</Typography>
                </Box>

                {/* Grid Layout for Eyelash */}
                <Box className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Box className="md:col-span-2">
                    <Swiper
                      modules={[EffectCoverflow, Pagination, Autoplay]}
                      effect="coverflow"
                      grabCursor={true}
                      centeredSlides={true}
                      slidesPerView={1}
                      coverflowEffect={{
                        rotate: 30,
                        stretch: 0,
                        depth: 100,
                        modifier: 1,
                        slideShadows: true,
                      }}
                      pagination={{
                        clickable: true,
                      }}
                      autoplay={{
                        delay: 2000,
                        disableOnInteraction: false,
                      }}
                      className="h-[400px]"
                    >
                      {eyelashGallery.map((item) => (
                        <SwiperSlide key={`coverflow-${item.id}`}>
                          <Paper className="relative h-full rounded-lg overflow-hidden shadow-lg">
                            <Image
                              src={item.image || "/placeholder.svg"}
                              alt={item.title[locale as "en" | "vi"]}
                              fill
                              className="object-cover"
                            />
                            <Box className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                              <Typography
                                variant="h5"
                                className="text-white font-semibold"
                              >
                                {item.title[locale as "en" | "vi"]}
                              </Typography>
                            </Box>
                          </Paper>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </Box>

                  <Box className="grid grid-rows-2 gap-6">
                    {eyelashGallery.slice(0, 2).map((item) => (
                      <Paper
                        key={`static-${item.id}`}
                        className="relative h-[190px] rounded-lg overflow-hidden shadow-lg"
                      >
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.title[locale as "en" | "vi"]}
                          fill
                          className="object-cover"
                        />
                        <Box className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                          <Typography
                            variant="h6"
                            className="text-white font-medium"
                          >
                            {item.title[locale as "en" | "vi"]}
                          </Typography>
                        </Box>
                      </Paper>
                    ))}
                  </Box>
                </Box>
              </TabPanel>

              {/* Eyebrow Tab Content */}
              <TabPanel value={tabValue} index={2}>
                <Box className="text-center mb-8">
                  <Typography variant="h4" className="text-accent mb-2">
                    {t("gallery.eyebrow.title")}
                  </Typography>
                  <Typography>{t("gallery.eyebrow.subtitle")}</Typography>
                </Box>

                {/* Masonry Layout for Eyebrow */}
                <Box className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Box className="md:col-span-2 md:row-span-2">
                    <Paper className="relative h-[500px] rounded-lg overflow-hidden shadow-lg">
                      <Image
                        src={eyebrowGallery[0].image || "/placeholder.svg"}
                        alt={eyebrowGallery[0].title[locale as "en" | "vi"]}
                        fill
                        className="object-cover"
                      />
                      <Box className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                        <Typography
                          variant="h5"
                          className="text-white font-semibold"
                        >
                          {eyebrowGallery[0].title[locale as "en" | "vi"]}
                        </Typography>
                      </Box>
                    </Paper>
                  </Box>

                  {eyebrowGallery.slice(1).map((item) => (
                    <Paper
                      key={`masonry-${item.id}`}
                      className="relative h-[240px] rounded-lg overflow-hidden shadow-lg"
                    >
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.title[locale as "en" | "vi"]}
                        fill
                        className="object-cover"
                      />
                      <Box className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                        <Typography
                          variant="h6"
                          className="text-white font-medium"
                        >
                          {item.title[locale as "en" | "vi"]}
                        </Typography>
                      </Box>
                    </Paper>
                  ))}
                </Box>
              </TabPanel>
            </Box>
          </Container>
        </Box>

        {/* CTA Section */}
        <Box className="py-16 px-4">
          <Container>
            <Box className="text-center">
              <Typography variant="h3" className="text-accent mb-4">
                {t("gallery.cta.title")}
              </Typography>
              <Typography className="text-foreground max-w-2xl mx-auto mb-8">
                {t("gallery.cta.description")}
              </Typography>
              <Button
                variant="contained"
                color="primary"
                size="large"
                component={Link}
                href="/booking"
                className="transition-all hover:scale-105"
              >
                {t("gallery.cta.button")}
              </Button>
            </Box>
          </Container>
        </Box>
      </main>
    </Box>
  );
}
