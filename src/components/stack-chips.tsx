export function StackChips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 font-mono text-[13px]">
      {items.map((item) => (
        <li key={item} className="rounded-md bg-primary/10 px-2.5 py-1 text-primary">
          {item}
        </li>
      ))}
    </ul>
  )
}
