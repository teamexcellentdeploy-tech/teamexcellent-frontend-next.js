export interface JumpLinkItem {
  label: string;
  href: string;
}

export default function InPageJumpLinks({
  items,
  label = "Jump to section",
}: {
  items: JumpLinkItem[];
  label?: string;
}) {
  return (
    <nav
      aria-label={label}
      className="w-full bg-white border-b border-zinc-200/80 py-3 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-2 text-xs sm:text-sm">
        <span className="font-semibold text-zinc-500 mr-1 hidden sm:inline">
          On this page:
        </span>
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="px-3 py-1.5 rounded-lg bg-[#F4F2F8] text-[#522871] font-semibold hover:bg-[#522871] hover:text-white transition-colors"
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
