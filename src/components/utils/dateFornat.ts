import { Language } from "@/lib/utils";

export const formatDate = (dateString: string, language: Language) => {
  const date = new Date(dateString);
  return date.toLocaleDateString(language === "en" ? "en-US" : "vi-VN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};
