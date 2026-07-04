import { useState, useRef, useEffect } from "react";
import { projects } from "../data/projects";

const PROMPT = "vrushank@portfolio:~$";

const HELP = [
  "available commands:",
  "  help        show this list",
  "  whoami      who I am",
  "  about       a bit more about me",
  "  projects    list my projects",
  "  open <n>    open project n on github",
  "  skills      tech I work with",
  "  contact     how to reach me",
  "  scroll <s>  jump to a section: about | projects | skills | contact",
  "  clear       clear the screen",
];

const SECTIONS = ["about", "projects", "skills", "contact"];

function Terminal() {
  const welcome = [
    "welcome to vrushank's portfolio  [v1.0]",
    "type 'help' to get started, or try 'projects'.",
    "",
  ];

  const [lines, setLines] = useState(
    welcome.map((text) => ({ kind: "out", text }))
  );
  const [input, setInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState([]);

  const inputRef = useRef(null);
  const bodyRef = useRef(null);
  const histIdx = useRef(null);

  // auto-scroll the terminal's OWN body (not the page) to the latest line
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const focusInput = () => inputRef.current?.focus();

  function run(raw) {
    const cmd = raw.trim();
    const [name, ...args] = cmd.split(/\s+/);
    const out = [];

    switch (name.toLowerCase()) {
      case "":
        break;
      case "help":
        out.push(...HELP);
        break;
      case "whoami":
        out.push("vrushank_rawal — ML Engineer & Backend Developer");
        break;
      case "about":
        out.push(
          "I build and ship end-to-end ML systems: cost-aware model",
          "selection, leakage-free pipelines, and clean serving code.",
          "Currently deepening MLOps + deep learning / GenAI."
        );
        break;
      case "projects":
      case "ls":
        projects.forEach((p, i) =>
          out.push(`  [${i + 1}] ${p.name} — ${p.stack.slice(0, 3).join(", ")}`)
        );
        out.push("", "tip: 'open <n>' to view the code on github.");
        break;
      case "open": {
        const idx = parseInt(args[0], 10) - 1;
        const p = projects[idx];
        if (p) {
          window.open(p.github, "_blank");
          out.push(`opening ${p.name} …`);
        } else {
          out.push(`no project '${args[0] || ""}'. try 'projects'.`);
        }
        break;
      }
      case "skills":
        out.push(
          "ML:      scikit-learn, Random Forest, XGBoost, pandas, numpy",
          "Backend: Python, FastAPI, PostgreSQL, REST",
          "Tooling: git, docker (learning), pytest, linux"
        );
        break;
      case "contact":
        out.push(
          "email:    vrushankraval48617@gmail.com",
          "github:   github.com/madBit10",
          "linkedin: linkedin.com/in/vrushank-rawal"
        );
        break;
      case "scroll": {
        const target = (args[0] || "").toLowerCase();
        if (SECTIONS.includes(target)) {
          document
            .getElementById(target)
            ?.scrollIntoView({ behavior: "smooth" });
          out.push(`scrolling to ${target} …`);
        } else {
          out.push(
            "usage: scroll <section>",
            `sections: ${SECTIONS.join(" | ")}`
          );
        }
        break;
      }
      case "clear":
        setLines([]);
        return;
      case "sudo":
        out.push("nice try 😏 — you don't have permission for that.");
        break;
      default:
        out.push(`command not found: ${name}. type 'help'.`);
    }

    setLines((prev) => [
      ...prev,
      { kind: "cmd", text: cmd },
      ...out.map((text) => ({ kind: "out", text })),
    ]);
  }

  function onSubmit(e) {
    e.preventDefault();
    run(input);
    if (input.trim()) setCmdHistory((prev) => [...prev, input.trim()]);
    histIdx.current = null;
    setInput("");
  }

  // ↑ / ↓ to walk through previous commands, like a real shell
  function onKeyDown(e) {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      histIdx.current =
        histIdx.current === null
          ? cmdHistory.length - 1
          : Math.max(0, histIdx.current - 1);
      setInput(cmdHistory[histIdx.current]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx.current === null) return;
      if (histIdx.current >= cmdHistory.length - 1) {
        histIdx.current = null;
        setInput("");
      } else {
        histIdx.current += 1;
        setInput(cmdHistory[histIdx.current]);
      }
    }
  }

  return (
    <section
      id="top"
      className="min-h-screen flex flex-col items-center justify-center px-4"
      onClick={focusInput}
    >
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

        {/* body / scrollback */}
        <div
          ref={bodyRef}
          className="p-4 text-sm leading-6 h-80 overflow-y-auto"
        >
          {lines.map((line, i) =>
            line.kind === "cmd" ? (
              <div key={i} className="text-neutral-200">
                <span className="text-green-400">{PROMPT}</span> {line.text}
              </div>
            ) : (
              <div
                key={i}
                className="text-neutral-400 whitespace-pre-wrap break-words"
              >
                {line.text}
              </div>
            )
          )}

          {/* live input line */}
          <form onSubmit={onSubmit} className="flex items-center gap-2">
            <span className="text-green-400 shrink-0">{PROMPT}</span>
            <input
              ref={inputRef}
              autoFocus
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              className="flex-1 bg-transparent outline-none text-neutral-200 caret-green-400"
              spellCheck={false}
              autoComplete="off"
              aria-label="terminal input"
            />
          </form>
        </div>
      </div>

      <p className="mt-6 text-xs text-neutral-600">
        try typing <span className="text-green-400">help</span> · scroll ↓ for
        the full site
      </p>
    </section>
  );
}

export default Terminal;
