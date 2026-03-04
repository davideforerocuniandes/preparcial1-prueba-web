import { Sector3Navbar } from "./_components/sector3-navbar"

export default function Sector3Layout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div>
      <Sector3Navbar />
      <div className="p-6">{children}</div>
    </div>
  )
}
