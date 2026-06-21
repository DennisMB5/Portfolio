const skills = {
  Languages: ["Python", "Java (learning)", "SQL", "JavaScript"],
  "Data & ML": ["Pandas", "NumPy", "scikit-learn", "PySpark", "NLP"],
  Tools: ["Git/GitHub", "Tableau", "Streamlit", "FAISS", "LangChain"],
};

export default function About() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-teal">
        about
      </p>
      <h1 className="mt-4 font-display text-3xl font-bold text-ivory md:text-4xl">
        Hi, I'm Dennis.
      </h1>

      <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-muted">
        <p>
          I'm a Computer Science graduate (B.E., Sir M. Visvesvaraya
          Institute of Technology, Bengaluru — CGPA 8.8/10, 2025) based in
          Bengaluru, India. I'm currently sharpening my data analysis and
          Python skills through an intensive training program at QSpiders.
        </p>
        <p>
          My work spans backend development and applied data science — I
          built backend services for a ride-hailing app during my internship
          at ZeroxPoint, and outside of that I've built a retrieval-augmented
          search system, a sentiment classifier, and a full market-data
          analytics pipeline.
        </p>
        <p>
          I think in Kannada and work in English — a translation layer I'm
          actively training to make faster, especially in live technical
          conversations. Outside of code, the gym is a non-negotiable part
          of my day.
        </p>
      </div>

      <div className="mt-14">
        <h2 className="font-mono text-xs uppercase tracking-widest text-signal">
          Skills
        </h2>
        <div className="mt-5 grid gap-6 sm:grid-cols-3">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category}>
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
                {category}
              </p>
              <ul className="mt-3 space-y-1.5">
                {items.map((item) => (
                  <li key={item} className="text-sm text-ivory/90">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
