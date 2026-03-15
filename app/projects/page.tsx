import type { Metadata } from "next";
import { PageContainer } from "@/components/PageContainer";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Projects | Arvind Rathor",
  description:
    "Selected work and projects by Arvind Rathor. Placeholder—replace with your own project descriptions.",
};

const projects = [
  {
    title: "Placeholder Project One",
    description:
      "Short placeholder description. Replace with a clear summary of what this project is and what role you played.",
    category: "Category A",
    year: "20XX",
  },
  {
    title: "Placeholder Project Two",
    description:
      "Short placeholder description. Replace with a clear summary of what this project is and what role you played.",
    category: "Category B",
    year: "20XX",
  },
  {
    title: "Placeholder Project Three",
    description:
      "Short placeholder description. Replace with a clear summary of what this project is and what role you played.",
    category: "Category C",
    year: "20XX",
  },
  {
    title: "Placeholder Project Four",
    description:
      "Short placeholder description. Replace with a clear summary of what this project is and what role you played.",
    category: "Category D",
    year: "20XX",
  },
  {
    title: "Placeholder Project Five",
    description:
      "Short placeholder description. Replace with a clear summary of what this project is and what role you played.",
    category: "Category E",
    year: "20XX",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <section className="border-b border-black py-16 md:py-24">
        <PageContainer>
          <SectionHeading
            title="Projects"
            subtitle="Placeholder intro. Replace with a short line that frames your work—e.g. selected client work, side projects, or initiatives."
          />
          <div className="divide-y-0">
            {projects.map((project, i) => (
              <ProjectCard
                key={i}
                title={project.title}
                description={project.description}
                category={project.category}
                href="#"
              />
            ))}
          </div>
        </PageContainer>
      </section>

      <CTASection
        title="Subscribe for updates"
        subtitle="Placeholder. Get notified when new projects or posts go live. Replace with your own copy."
      />
    </>
  );
}
