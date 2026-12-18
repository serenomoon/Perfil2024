import { WorksView } from "../../../features/works/components/WorksView";

export const metadata = {
  title: "Trabajos",
  description:
    "Proyectos y experiencia en desarrollo web y mobile de Saulo Fernández: React, Next.js, Angular, Node.js, NestJS y más.",
  alternates: {
    canonical: "/jobs",
  },
};

export default function JobsPage() {
  return <WorksView />;
}
