import { ContactView } from "../../features/contact/components/ContactView";

export const metadata = {
  title: "Contacto",
  description:
    "Contactá a Saulo Fernández por LinkedIn, GitHub, Instagram o correo electrónico.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return <ContactView />;
}
