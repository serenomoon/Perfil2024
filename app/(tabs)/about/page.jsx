import { AboutView } from "../../../features/about/components/AboutView";

export const metadata = {
  title: "Sobre mí",
  description:
    "Conocé más sobre Saulo Fernández, Técnico Universitario en Programación, su formación académica y sus pasiones.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return <AboutView />;
}
