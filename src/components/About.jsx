function About() {
  return (
    <section id="about" className="max-w-3xl mx-auto px-4 py-24">
      <h2 className="text-green-400 text-lg mb-6">
        <span className="text-neutral-600">$</span> cat about.md
      </h2>
      <div className="space-y-4 text-neutral-400 leading-7 text-sm">
        <p>
          I'm an ML engineer with a strong backend foundation. My focus is the
          full lifecycle: framing the problem around real business cost,
          engineering features, selecting and validating models, and shipping
          them as maintainable services with tests, logging and reproducible
          pipelines.
        </p>
        <p>
          I care about the details that separate a notebook from a product —
          leakage-free pipelines, cost-aware metrics (recall over accuracy when
          it matters), and clean serving code. I'm currently deepening my MLOps
          and deep-learning / GenAI skills.
        </p>
      </div>
    </section>
  );
}

export default About;
