# 📓 Portfolio Build — Learning Notes

Terminal-dark React portfolio. One entry per concept learned: `concept → what it is → why / gotcha`.

## Setup / tooling
- **Vite** → modern build tool that scaffolds + runs React (`npm create vite@latest`). Instant hot-reload; replaces the deprecated Create React App.
- **npm run dev** → starts local dev server (http://localhost:5173). `npm install` pulls deps into `node_modules/`.
- **ESLint** ships with the Vite React template (`eslint.config.js`) → the *linter* (catches bugs/bad patterns). **Prettier** is separate → the *formatter* (spacing/quotes). ESLint = "is it correct?", Prettier = "is it formatted?". May add Prettier later.

## Tailwind CSS (v4)
- Setup = `npm install tailwindcss @tailwindcss/vite`, add `tailwindcss()` plugin in `vite.config.js`, and `@import "tailwindcss";` in `src/index.css`. No `tailwind.config.js` / PostCSS needed in v4.
- **Utility classes** → style directly in JSX via `className`; each class = one small CSS rule. Faster than separate CSS files. e.g. `bg-neutral-950` (near-black bg), `text-green-400`, `font-mono`, `min-h-screen`, `text-3xl`, `mt-2`.

## React core concepts
- **Component** → a JS function that returns UI. The whole app is composed of these (Lego). Names MUST start with a Capital letter (React uses it to distinguish components from HTML tags). Ends with `export default X` so other files can `import` it (main.jsx mounts App).
- **JSX** → HTML-like markup written inside JavaScript; React turns it into real DOM. Drop JS into it with `{ }` (used later for looping over data).
  - Escape special chars: `&gt;` = `>`, `&lt;` = `<` (raw `>` can confuse the parser).
  - **One parent element rule** → a component must return a SINGLE top-level element.
- **`className`, not `class`** → `class` is a reserved JS word, so JSX renames the HTML attribute to `className`. Same thing.
- **Fragment `<> ... </>`** → invisible wrapper that satisfies the one-parent rule WITHOUT adding a `<div>` to the page. Use a Fragment to group; use a styled `<div>` when the wrapper itself needs a look (bg/centering/padding).
- **Semantic HTML** → `<h1>` = main heading (one per page), `<p>` = paragraph, `<section>` = a distinct page section (better for SEO/screen readers than a plain `<div>`). Block-level siblings are NOT nested (never `<p>` inside `<h1>`).

## Component composition (multi-file)
- A page = a vertical STACK of section components; `App` just renders `<Navbar /> <Hero /> <About /> ...` like a table of contents.
- Each component lives in its OWN file under `src/components/` (e.g. `Hero.jsx`), one component per file, filename matches component.
- **export / import** connect files: file ends with `export default Hero`; `App.jsx` pulls it in with `import Hero from './components/Hero'`. `./` = relative to current file; `.jsx` extension optional in the import.

## Flexbox (layout)
- `flex` on a container lines up its direct children. **Default axis = horizontal (row)** → that's why siblings sit side by side.
- `justify-center` = center along the MAIN axis; `items-center` = center along the CROSS axis.
- `flex-col` = flip main axis to vertical → children stack top-to-bottom (and the two center classes swap which direction they act on).
- Two ways to stack an h1+p: (1) `flex-col` on the parent, or (2) wrap them in an inner `<div>` and let the outer flex center the group.

## Props (passing data INTO a component)
- `<ProjectCard project={project} />` → passes data down. Inside: `function ProjectCard({ project })` destructures it out. One component renders many items with different data.
- Data lives in plain JS files (`src/data/projects.js`, `skills.js`) exported as arrays/objects → keeps content separate from UI (edit content without touching JSX).

## List rendering with .map()
- `{projects.map((p) => <ProjectCard key={p.name} project={p} />)}` turns a data array into JSX elements.
- **`key`** = a unique id per item so React can track which changed. Required on lists.
- `{ }` in JSX = "run JavaScript here" — that's how map/variables get embedded.

## State & refs (the core of React)
- **useState** → a component's memory. `const [input, setInput] = useState("")`. Changing state via the setter triggers a re-render (UI auto-updates). The terminal uses it for the typed `input` and the `lines` scrollback.
- Core React loop: **update state → React re-renders → UI reflects new state.** You never touch the DOM directly.
- **Controlled input** → `<input value={input} onChange={e => setInput(e.target.value)} />`. React state is the single source of truth for the field.
- **useRef** → a handle to a DOM node that does NOT trigger re-renders. Used for `inputRef` (auto-focus) and `bodyRef` (scroll the terminal body).
- **Bug fixed:** `element.scrollIntoView()` scrolls the whole PAGE to reveal an element (made pressing Enter jump the page). Fix = scroll the container's OWN bar: `bodyRef.current.scrollTop = bodyRef.current.scrollHeight`.
- Smooth anchor nav: `html { scroll-behavior: smooth; }` makes all `#id` links + `scrollIntoView({behavior:"smooth"})` glide.

## Deployment (Vercel + git)
- Code pushed to GitHub (`git push origin main`). Vercel imports the repo → auto-detects **Vite** preset (build `npm run build`, output `dist`).
- **CI/CD:** every push to `main` auto-rebuilds + redeploys the live site. No manual deploy.
- `.gitignore` excludes `node_modules/` and `dist/` (regenerated on build — never commit them).
- 🚀 LIVE: https://portfolio-website-xi-six-76.vercel.app/

## Current state
- Full site live: Navbar · interactive Terminal hero · About · Projects grid · Skills · Contact.
- **Next (optional):** Framer Motion animations (fade-in on scroll, terminal boot-up typing), mobile QA; later a FastAPI backend for a live ML-model demo.
