function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full flex justify-between items-center gap-3 px-4 sm:px-6 py-3 sm:py-4 bg-neutral-950/80 backdrop-blur border-b border-neutral-800 font-mono text-xs sm:text-sm">
      <a href="#top" className="text-green-400 hover:text-green-300 shrink-0">
        {/* short prompt on mobile, full prompt from sm: up */}
        <span className="sm:hidden">~$</span>
        <span className="hidden sm:inline">vrushank@portfolio:~$</span>
      </a>
      <div className="flex gap-3 sm:gap-6 text-neutral-400">
        <a href="#about" className="hover:text-green-400">about</a>
        <a href="#projects" className="hover:text-green-400">projects</a>
        <a href="#skills" className="hover:text-green-400">skills</a>
        <a href="#contact" className="hover:text-green-400">contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
