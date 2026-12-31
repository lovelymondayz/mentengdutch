interface Props {
  label: string
  children: React.ReactNode
}

export default function SectionTitle({ label, children }: Props) {
  return (
    <div>
      <p className="text-sm font-semibold text-text-muted">{label}</p>
      <h2 className="mt-2 font-display text-3xl text-primary md:text-4xl">{children}</h2>
    </div>
  )
}
