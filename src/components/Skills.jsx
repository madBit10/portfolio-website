import { skills } from "../data/skills";

function Skills() {
  return (
    <section id="skills" className="max-w-3xl mx-auto px-4 py-24">
      <h2 className="text-green-400 text-lg mb-8">
        <span className="text-neutral-600">$</span> cat skills.json
      </h2>
      <div className="space-y-6">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group}>
            <h3 className="text-neutral-300 text-sm mb-3">{group}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span
                  key={item}
                  className="rounded border border-neutral-800 bg-neutral-900/40 px-3 py-1 text-xs text-neutral-400"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
