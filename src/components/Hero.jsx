function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-2xl rounded-lg border border-neutral-800 bg-neutral-900/60 shadow-2xl shadow-green-900/10">
        {/* title bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-800">
          <span className="h-3 w-3 rounded-full bg-red-500" />
          <span className="h-3 w-3 rounded-full bg-yellow-500" />
          <span className="h-3 w-3 rounded-full bg-green-500" />
          <span className="ml-2 text-xs text-neutral-500">
            vrushank@portfolio: ~
          </span>
        </div>

        {/* body */}
        <div className="p-6 text-sm leading-7">
          <p>
            <span className="text-green-400">$</span> whoami
          </p>
          <p className="text-neutral-200">
            vrushank_rawal — ML Engineer &amp; Backend Developer
          </p>

          <p className="mt-3">
            <span className="text-green-400">$</span> cat summary.txt
          </p>
          <p className="text-neutral-400">
            I build and ship end-to-end ML systems — from data pipelines and
            cost-aware model selection to serving them behind clean APIs.
          </p>

          <p className="mt-3">
            <span className="text-green-400">$</span> ./links.sh
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded border border-green-500/40 px-3 py-1 text-green-400 hover:bg-green-500/10"
            >
              ./projects
            </a>
            <a
              href="https://github.com/madBit10"
              target="_blank"
              rel="noreferrer"
              className="rounded border border-neutral-700 px-3 py-1 text-neutral-300 hover:border-green-500/40 hover:text-green-400"
            >
              github
            </a>
            <a
              href="#contact"
              className="rounded border border-neutral-700 px-3 py-1 text-neutral-300 hover:border-green-500/40 hover:text-green-400"
            >
              contact
            </a>
          </div>
        </div>
      </div>

      <p className="mt-6 text-xs text-neutral-600 animate-pulse">scroll ↓</p>
    </section>
  );
}

export default Hero;
