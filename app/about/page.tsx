import { Metadata } from "next";
import AboutPage from "@/components/pages/AboutPage";

export const metadata: Metadata = {
  title: "Hakkımızda | Lawcase",
  description:
    "LawCase Hukuk Bürosu olarak, dürüstlük ve titizlikle olağanüstü hukuk hizmetleri sunmaya kararlıyız.",
};

export default function About() {
  return <AboutPage />;
}

