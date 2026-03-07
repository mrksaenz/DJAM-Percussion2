export function SiteBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute left-[-12rem] top-[4rem] h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,rgba(255,197,107,0.28),rgba(255,197,107,0))]" />
      <div className="absolute right-[-10rem] top-[10rem] h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(63,112,76,0.18),rgba(63,112,76,0))]" />
      <div className="absolute bottom-[-14rem] left-[18%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(17,17,17,0.08),rgba(17,17,17,0))]" />
    </div>
  );
}
