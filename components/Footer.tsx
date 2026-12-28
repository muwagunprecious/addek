export default function Footer() {
  return (
    <footer className="border-t border-[#161D13] bg-[#080A08] py-10 text-[#8A9484]">
      <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-4 px-6 text-[13px] sm:flex-row sm:items-center md:px-10 lg:px-16">
        <div className="inline-flex items-center gap-2 text-white">
          <span className="font-display text-[17px] font-bold tracking-[-0.03em]">
            addek
          </span>
          <span className="text-[#4F5A4A]">·</span>
          <span className="text-[#8A9484]">Indigenous. Smart. Efficient.</span>
        </div>

        <p>© 2026 ADDEK. All rights reserved.</p>
      </div>
    </footer>
  );
}
