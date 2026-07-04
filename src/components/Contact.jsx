function Contact() {
  return (
    <footer id="contact" className="border-t border-neutral-800 px-4 py-16">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-green-400 text-lg mb-4">
          <span className="text-neutral-600">$</span> ./contact.sh
        </h2>
        <p className="text-neutral-400 text-sm mb-6">
          Open to Software Engineer / ML Engineer / MLOps roles — let's talk.
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-sm">
          <a
            href="mailto:vrushankraval48617@gmail.com"
            className="text-neutral-300 hover:text-green-400"
          >
            email
          </a>
          <a
            href="https://github.com/madBit10"
            target="_blank"
            rel="noreferrer"
            className="text-neutral-300 hover:text-green-400"
          >
            github
          </a>
          <a
            href="https://www.linkedin.com/in/vrushank-rawal/"
            target="_blank"
            rel="noreferrer"
            className="text-neutral-300 hover:text-green-400"
          >
            linkedin
          </a>
        </div>
        <p className="mt-10 text-xs text-neutral-600">
          built with react + tailwind · © 2026 vrushank rawal
        </p>
      </div>
    </footer>
  );
}

export default Contact;
