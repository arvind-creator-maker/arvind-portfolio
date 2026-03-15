import { NewsletterSignupForm } from "./NewsletterSignupForm";

export function CTASection({
  title = "Get the weekly newsletter",
  subtitle = "One email per week. Insights, updates, and no spam. Placeholder copy—replace with your own.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section
      id="newsletter"
      className="border-t border-black bg-white py-16 md:py-24"
      aria-labelledby="newsletter-heading"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <h2
          id="newsletter-heading"
          className="font-heading text-3xl font-bold tracking-tight text-black md:text-4xl"
        >
          {title}
        </h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-black/80">
          {subtitle}
        </p>
        <div className="mt-8">
          <NewsletterSignupForm />
        </div>
      </div>
    </section>
  );
}
