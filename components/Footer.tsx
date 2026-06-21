export default function Footer() {
  return (
    <footer className="border-t border-line/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-xs text-muted md:flex-row">
        <p className="font-mono">
          © {new Date().getFullYear()} Dennis M B · Bengaluru, India
        </p>
        <p className="font-mono">
          built with next.js · deployed on vercel
        </p>
      </div>
    </footer>
  );
}
