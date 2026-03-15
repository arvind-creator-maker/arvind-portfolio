import Link from "next/link";
import { PageContainer } from "@/components/PageContainer";
import { SectionHeading } from "@/components/SectionHeading";
import { NewsletterSignupForm } from "@/components/NewsletterSignupForm";
import { ProjectCard } from "@/components/ProjectCard";
import { CTASection } from "@/components/CTASection";

const featuredProjects = [
  {
    title: "Placeholder Project One",
    description:
      "Short placeholder description for the first featured project. Replace with your actual project summary.",
    category: "Category A",
  },
  {
    title: "Placeholder Project Two",
    description:
      "Short placeholder description for the second featured project. Replace with your actual project summary.",
    category: "Category B",
  },
  {
    title: "Placeholder Project Three",
    description:
      "Short placeholder description for the third featured project. Replace with your actual project summary.",
    category: "Category C",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="border-b border-black py-16 md:py-24 lg:py-32">
        <PageContainer>
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl font-bold tracking-tight text-black md:text-5xl lg:text-6xl">
              Placeholder Headline — Who I Am
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-black/80 md:text-2xl">
              Short supporting subheadline. Replace with a clear, bold statement
              that tells visitors what you do and why they should care.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#newsletter"
                className="inline-block rounded border-2 border-accent bg-accent px-6 py-3 font-heading text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-black hover:border-black text-center"
              >
                Join the Newsletter
              </a>
              <Link
                href="/projects"
                className="inline-block rounded border-2 border-black px-6 py-3 font-heading text-sm font-bold uppercase tracking-wide text-black transition-colors hover:bg-black hover:text-white text-center"
              >
                View Projects
              </Link>
            </div>
          </div>
        </PageContainer>
      </section>

      <section id="newsletter" className="border-b border-black py-16 md:py-24">
        <PageContainer>
          <SectionHeading
            title="Get the weekly newsletter"
            subtitle="Placeholder copy: One email per week. Insights, updates, and no spam. Replace with your own compelling reason to subscribe."
          />
          <NewsletterSignupForm />
        </PageContainer>
      </section>

      <section className="border-b border-black py-16 md:py-24">
        <PageContainer>
          <SectionHeading
            title="Selected Projects"
            subtitle="Placeholder intro. A few highlights—replace with your own projects and descriptions."
          />
          <div className="divide-y-0">
            {featuredProjects.map((project, i) => (
              <ProjectCard
                key={i}
                title={project.title}
                description={project.description}
                category={project.category}
                href="/projects"
              />
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/projects"
              className="inline-block font-heading text-sm font-bold uppercase tracking-wide text-accent hover:underline"
            >
              View all projects →
            </Link>
          </div>
        </PageContainer>
      </section>

      <section className="border-b border-black py-16 md:py-24">
        <PageContainer>
          <SectionHeading
            title="About Arvind"
            subtitle="Placeholder intro paragraph. Replace with a short teaser that invites visitors to read more on the About page."
          />
          <p className="max-w-2xl text-lg leading-relaxed text-black/80">
            Placeholder bio teaser. A brief paragraph that introduces who Arvind
            Rathor is and what he does. Keep it concise and compelling so
            visitors want to learn more.
          </p>
          <Link
            href="/about"
            className="mt-6 inline-block font-heading text-sm font-bold uppercase tracking-wide text-accent hover:underline"
          >
            Read full story →
          </Link>
        </PageContainer>
      </section>

      <CTASection
        title="Stay in the loop"
        subtitle="Placeholder closing CTA. One last nudge to join the newsletter. Replace with your own message."
      />
    </>
  );
}
