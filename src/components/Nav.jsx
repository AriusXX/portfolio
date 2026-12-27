export default function Nav() {
  return (
    <header className="border-b border-neutral-200">
      <nav className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
        <a href="#home" className="font-semibold">Billy</a>
        <div className="flex gap-6 text-sm text-neutral-600">
          <a href="#projects" className="hover:text-neutral-900">Projects</a>
          <a href="#about" className="hover:text-neutral-900">About</a>
          <a href="#contact" className="hover:text-neutral-900">Contact</a>
        </div>
      </nav>
    </header>
  );
}