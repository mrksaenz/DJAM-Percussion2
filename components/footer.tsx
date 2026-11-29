export function Footer() {
  return (
    <footer className="border-t border-black/5 bg-[rgba(255,255,255,0.78)] px-6 py-8 backdrop-blur-sm lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 text-sm text-steel sm:flex-row sm:items-center sm:justify-between">
        <p className="font-medium text-ink">Percussion Writing by Mark Saenz</p>
        <a
          href="mailto:mrksaenz@gmail.com"
          className="transition-colors hover:text-ink"
        >
          mrksaenz@gmail.com
        </a>
      </div>
    </footer>
  );
}
