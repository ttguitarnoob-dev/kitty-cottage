export default function PooassLayout({
    children,
  }: {
    children: React.ReactNode
  }) {
    return (
      <div style={{ display: "flex" }}>
        <aside>Sidebar</aside>
        <section>{children}</section>
      </div>
    )
  }