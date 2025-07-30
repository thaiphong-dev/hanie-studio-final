import Image from "next/image";
import Link from "next/link";
import { Button } from "@mui/material";

export default function AboutPage() {
  const team = [
    {
      name: "Emma Johnson",
      role: "Founder & Lead Stylist",
      bio: "With over 15 years of experience in the beauty industry, Emma founded Hanie Studio with a vision to provide premium beauty services in Bangkok.",
      image: "/team-founder.jpg",
    },
    {
      name: "Sophie Chen",
      role: "Senior Lash Technician",
      bio: "Sophie specializes in creating stunning, natural-looking lash extensions that enhance your eyes and boost your confidence.",
      image: "/team-lash.jpg",
    },
    {
      name: "Mia Patel",
      role: "Brow Artist",
      bio: "Mia is an expert in eyebrow shaping and styling, helping clients achieve the perfect brows to frame their face.",
      image: "/team-brow.jpg",
    },
    {
      name: "Lily Wang",
      role: "Skincare Specialist",
      bio: "Lily is passionate about helping clients achieve healthy, glowing skin through customized facial treatments and skincare routines.",
      image: "/team-skin.jpg",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow pt-24 bg-background text-foreground">
        {/* Hero Section */}
        <section className="relative h-[300px]">
          <div className="absolute inset-0">
            <Image
              src="/images/hero.jpg"
              alt="About Us"
              fill
              className="object-cover brightness-[0.7]"
              priority
            />
          </div>
          <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              About Hanie Studio
            </h1>
            <p className="text-xl text-white">
              Our story, mission, and the team behind your beauty experience
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16 px-4 bg-session">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-accent mb-6">
                  Our Story
                </h2>
                <div className="prose max-w-none">
                  <p>
                    Founded in 2018, Hanie Studio was born from a passion for
                    beauty and a desire to create a sanctuary where clients
                    could receive premium beauty services in a relaxing
                    environment.
                  </p>
                  <p>
                    What started as a small lash studio has grown into a
                    comprehensive beauty destination, offering a wide range of
                    services from eyelash extensions to facial treatments, all
                    delivered with the same dedication to quality and customer
                    satisfaction.
                  </p>
                  <p>
                    Over the years, we&apos;ve had the privilege of serving
                    thousands of clients, helping them look and feel their best
                    for everyday life and special occasions. Our commitment to
                    excellence has earned us a reputation as one of
                    Bangkok&apos;s premier beauty studios.
                  </p>
                </div>
              </div>
              <div className="relative h-[400px] rounded-lg overflow-hidden">
                <Image
                  src="/about-story.jpg"
                  alt="Our Studio"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Our Mission */}
        <section className="py-16 bg-pink-50 px-4">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl font-bold text-[#4a2c2a] mb-6">
              Our Mission
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-12">
              At Hanie Studio, our mission is to enhance your natural beauty
              while providing a relaxing and rejuvenating experience. We believe
              that everyone deserves to feel confident and beautiful.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-md">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-pink-500"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-[#4a2c2a] mb-4">
                  Quality Service
                </h3>
                <p className="text-gray-700">
                  We are committed to providing the highest quality beauty
                  services using premium products and techniques.
                </p>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-md">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-pink-500"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-[#4a2c2a] mb-4">
                  Safety First
                </h3>
                <p className="text-gray-700">
                  Your safety is our priority. We maintain strict hygiene
                  standards and use only safe, tested products.
                </p>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-md">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-pink-500"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                    <line x1="9" y1="9" x2="9.01" y2="9"></line>
                    <line x1="15" y1="9" x2="15.01" y2="9"></line>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-[#4a2c2a] mb-4">
                  Client Satisfaction
                </h3>
                <p className="text-gray-700">
                  We strive to exceed your expectations and ensure you leave our
                  studio feeling beautiful and confident.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Meet Our Team */}
        <section className="py-16 px-4 bg-session ">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold text-accent mb-12 text-center">
              Meet Our Team
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member) => (
                <div
                  key={member.name}
                  className="bg-white rounded-lg overflow-hidden shadow-md"
                >
                  <div className="h-64 relative">
                    <Image
                      src={
                        member.image || "/placeholder.svg?height=300&width=300"
                      }
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-[#4a2c2a] mb-1">
                      {member.name}
                    </h3>
                    <p className="text-pink-500 font-medium mb-4">
                      {member.role}
                    </p>
                    <p className="text-gray-700">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-pink-50 px-4">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl font-bold text-[#4a2c2a] mb-4">
              Experience the Hanie Studio Difference
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto mb-8">
              Book your appointment today and let our team of professionals take
              care of your beauty needs.
            </p>
            <Button
              variant="contained"
              size="medium"
              className="transition-all hover:scale-105 cursor-pointer"
            >
              <Link href="/booking">Book Your Appointment</Link>
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}
