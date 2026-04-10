export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-900/50 bg-black/40 mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-zinc-600 text-xs tracking-wider uppercase font-semibold text-center md:text-left">
          © 2024 THE NEON ARCHITECT. ALL RIGHTS RESERVED.
        </p>

        <div className="flex items-center gap-8 text-xs font-semibold tracking-widest uppercase text-zinc-500">
          <a href="#" className="hover:text-white transition-colors">GITHUB</a>
          <a href="#" className="hover:text-white transition-colors">LINKEDIN</a>
          <a href="#" className="hover:text-white transition-colors">TWITTER</a>
        </div>
      </div>
    </footer>
  );
}
