export default function MethodRail({ steps }: { steps: number }) {
  return (
    <div aria-hidden className="relative mt-10 hidden lg:block">
      <div className="absolute left-0 right-0 top-[4px] h-px bg-black/15" />
      <div className="relative grid" style={{ gridTemplateColumns: `repeat(${steps}, minmax(0, 1fr))` }}>
        {Array.from({ length: steps }).map((_, i) => (
          <span key={i} className="block h-2 w-2 rounded-full bg-[#111111]" />
        ))}
      </div>
    </div>
  );
}
