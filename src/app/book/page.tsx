import type { Metadata } from "next";
import { BookPageView } from "@/components/pages/BookPageView";

export const metadata: Metadata = {
  title: "Book Sensory Play, Clubs & Therapy | Bedford, NS",
};

export default function BookPage() {
  return <BookPageView />;
}
