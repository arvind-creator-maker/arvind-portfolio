import type { Metadata } from "next";
import { PageContainer } from "@/components/PageContainer";
import { SectionHeading } from "@/components/SectionHeading";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About | Arvind Rathor",
  description:
    "Learn more about Arvind Rathor. Placeholder—replace with your own about page description.",
};

const milestones = [
  { year: "20XX", label: "Placeholder milestone one" },
  { year: "20XX", label: "Placeholder milestone two" },
  { year: "20XX", label: "Placeholder milestone three" },
  { year: "20XX", label: "Placeholder milestone four" },
];

const values = [
  "Placeholder value or philosophy point one.",
  "Placeholder value or philosophy point two.",
  "Placeholder value or philosophy point three.",
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-black py-16 md:py-24">
        <PageContainer>
          <SectionHeading
            title="About Arvind"
            subtitle="Placeholder intro. Replace with a short sentence that sets the tone for this page."
          />
          <div className="prose prose-lg max-w-none">
            <p className="text-lg leading-relaxed text-black/80">
              Placeholder paragraph one. Replace with your real story—who you
              are, what you do, and what drives you. Keep it personal and
              readable.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-black/80">
              Placeholder paragraph two. Expand on your background, experience,
              or mission. Build trust and give visitors a reason to stay and
              subscribe.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-black/80">
              Placeholder paragraph three. You can add more paragraphs as needed.
              Keep the tone consistent and the layout spacious.
            </p>
          </div>
        </PageContainer>
      </section>

      <section className="border-b border-black py-16 md:py-24">
        <PageContainer>
          <h2 className="font-heading text-2xl font-bold tracking-tight text-black md:text-3xl">
            Milestones
          </h2>
          <p className="mt-2 text-black/70">
            Placeholder subtitle. Replace with a short intro to your timeline.
          </p>
          <ul className="mt-10 space-y-8" role="list">
            {milestones.map((item, i) => (
              <li key={i} className="flex flex-col gap-1 sm:flex-row sm:gap-8">
                <span className="font-heading text-sm font-bold uppercase tracking-wide text-accent shrink-0 w-16">
                  {item.year}
                </span>
                <span className="text-lg text-black/80">{item.label}</span>
              </li>
            ))}
          </ul>
        </PageContainer>
      </section>

      <section className="border-b border-black py-16 md:py-24">
        <PageContainer>
          <h2 className="font-heading text-2xl font-bold tracking-tight text-black md:text-3xl">
            Values & Philosophy
          </h2>
          <p className="mt-2 text-black/70">
            Placeholder intro. Replace with a short line about what you believe
            in.
          </p>
          <ul className="mt-10 space-y-4" role="list">
            {values.map((value, i) => (
              <li
                key={i}
                className="flex gap-3 text-lg leading-relaxed text-black/80"
              >
                <span className="text-accent shrink-0">—</span>
                {value}
              </li>
            ))}
          </ul>
        </PageContainer>
      </section>

      <CTASection
        title="Get the weekly newsletter"
        subtitle="Placeholder. Stay updated with insights and updates. Replace with your own CTA copy."
      />
    </>
  );
}
