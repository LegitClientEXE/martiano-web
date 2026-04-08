import { Nav } from "@/components/nav"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { Pricing } from "@/components/pricing"
import { Process } from "@/components/process"
import { Trust } from "@/components/trust"
import { LoginSection } from "@/components/login-section"
import { Footer } from "@/components/footer"
import { SectionDivider } from "@/components/section-divider"

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <div className="relative bg-[#050505]">
          <SectionDivider />
          <Features />
          <SectionDivider />
          <Pricing />
          <SectionDivider />
          <Process />
          <SectionDivider />
          <Trust />
          <SectionDivider />
          <LoginSection />
        </div>
      </main>
      <Footer />
    </>
  )
}
