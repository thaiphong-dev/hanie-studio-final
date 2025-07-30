import type React from "react";
import { useState } from "react";
import Image from "next/image";
import {
  Button,
  TextField,
  Typography,
  Box,
  Grid,
  Paper,
  Alert,
} from "@mui/material";

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send the form data to a server
    setFormSubmitted(true);
  };

  return (
    <Box className="flex flex-col min-h-screen bg-background text-foreground">
      <main className="flex-grow pt-24 text-accent bg-secondary/50">
        {/* Hero Section */}
        <Box className="relative h-[300px]">
          <Box className="absolute inset-0">
            <Image
              src="/images/hero.jpg"
              alt="Contact Us"
              fill
              className="object-cover brightness-[0.7]"
              priority
            />
          </Box>
          <Box className="relative h-full flex flex-col items-center justify-center text-center px-4">
            <Typography variant="h3" className="text-white mb-4">
              Contact Us
            </Typography>
            <Typography variant="h5" className="text-white">
              We&apos;d love to hear from you
            </Typography>
          </Box>
        </Box>

        {/* Contact Form and Info */}
        <Box className="py-16 px-4">
          <Box className="container mx-auto max-w-6xl">
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Typography variant="h4" className="mb-6">
                  Get in Touch
                </Typography>
                {formSubmitted ? (
                  <Alert severity="success" className="mb-4">
                    <Typography variant="h6" className="text-green-800 mb-2">
                      Thank You!
                    </Typography>
                    <Typography className="text-green-700">
                      Your message has been sent successfully. We&apos;ll get
                      back to you as soon as possible.
                    </Typography>
                  </Alert>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={6}>
                        <TextField
                          id="first-name"
                          label="First Name"
                          fullWidth
                          required
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          id="last-name"
                          label="Last Name"
                          fullWidth
                          required
                        />
                      </Grid>
                    </Grid>
                    <TextField
                      id="email"
                      label="Email"
                      type="email"
                      fullWidth
                      required
                    />
                    <TextField id="phone" label="Phone" type="tel" fullWidth />
                    <TextField
                      id="subject"
                      label="Subject"
                      fullWidth
                      required
                    />
                    <TextField
                      id="message"
                      label="Message"
                      multiline
                      rows={5}
                      fullWidth
                      required
                    />
                    <Box className="w-full flex justify-end items-center">
                      <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        className="cursor-pointer"
                      >
                        Send Message
                      </Button>
                    </Box>
                  </form>
                )}
              </Grid>

              <Grid item xs={12} md={6}>
                <Typography variant="h4" className="mb-6">
                  Contact Information
                </Typography>
                <Paper
                  elevation={1}
                  className="bg-accent/10 rounded-lg p-8 mb-8"
                >
                  <Box className="space-y-6">
                    <Box className="flex items-start">
                      <Box className="bg-white p-3 rounded-full mr-4">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6 text-accent"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                      </Box>
                      <Box>
                        <Typography
                          variant="subtitle1"
                          className="font-semibold text-accent mb-1"
                        >
                          Address
                        </Typography>
                        <Typography className="text-primary">
                          55 Nguyễn nhạc, Quy Nhơn, Bình Định
                        </Typography>
                      </Box>
                    </Box>

                    <Box className="flex items-start">
                      <Box className="bg-white p-3 rounded-full mr-4">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6 text-accent"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                          />
                        </svg>
                      </Box>
                      <Box>
                        <Typography
                          variant="subtitle1"
                          className="font-semibold text-accent mb-1"
                        >
                          Phone
                        </Typography>
                        <Typography className="text-primary">
                          0967 273 066
                        </Typography>
                      </Box>
                    </Box>

                    <Box className="flex items-start">
                      <Box className="bg-white p-3 rounded-full mr-4">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6 text-accent"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                      </Box>
                      <Box>
                        <Typography
                          variant="subtitle1"
                          className="font-semibold text-accent mb-1"
                        >
                          Email
                        </Typography>
                        <Typography className="text-primary">
                          info@haniestudio.com
                        </Typography>
                      </Box>
                    </Box>

                    <Box className="flex items-start">
                      <Box className="bg-white p-3 rounded-full mr-4">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6 text-accent"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </Box>
                      <Box>
                        <Typography
                          variant="subtitle1"
                          className="font-semibold text-accent mb-1"
                        >
                          Opening Hours
                        </Typography>
                        <Typography className="text-primary">
                          Monday - Sunday: 08:00 AM - 07:00 PM
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Paper>

                <Typography variant="h5" className="mb-4">
                  Follow Us
                </Typography>
                <Box className="flex space-x-4">
                  <a
                    href="#"
                    className="bg-pink-100 hover:bg-pink-200 p-3 rounded-full transition-colors"
                  >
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
                      className="text-accent"
                    >
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                    </svg>
                  </a>
                  <a
                    href="#"
                    className="bg-pink-100 hover:bg-pink-200 p-3 rounded-full transition-colors"
                  >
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
                      className="text-accent"
                    >
                      <rect
                        x="2"
                        y="2"
                        width="20"
                        height="20"
                        rx="5"
                        ry="5"
                      ></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  </a>
                  <a
                    href="#"
                    className="bg-pink-100 hover:bg-pink-200 p-3 rounded-full transition-colors"
                  >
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
                      className="text-accent"
                    >
                      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                    </svg>
                  </a>
                  <a
                    href="#"
                    className="bg-pink-100 hover:bg-pink-200 p-3 rounded-full transition-colors"
                  >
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
                      className="text-accent"
                    >
                      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                    </svg>
                  </a>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Box>

        {/* Map Section */}
        <Box className="py-8 px-4">
          <Box className="container mx-auto max-w-6xl">
            <Box className="bg-gray-200 rounded-lg overflow-hidden h-[400px] relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.235893955029!2d109.21657847493134!3d13.764643196996339!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x316f6dc4164d4271%3A0x2b0520a3900f15f8!2sHanie%20Nails%20Quy%20Nhon!5e0!3m2!1svi!2s!4v1740909990116!5m2!1svi!2s"
                style={{ border: 0, width: "100%", height: "100%" }}
                allowFullScreen
                loading="lazy"
              ></iframe>
            </Box>
          </Box>
        </Box>
      </main>
    </Box>
  );
}
