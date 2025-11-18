import { Header } from '@/components/header'
import { HeroSection } from '@/components/hero-section'
import { MessageCard } from '@/components/message-card'
import { ServicesSection } from '@/components/services-section'
import { Footer } from '@/components/footer'
import { FloatingCallButton } from '@/components/floating-call-button'
import { BottomNavigation } from '@/components/bottom-navigation'

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col pb-20">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <MessageCard />
        <ServicesSection />
      </main>
      <Footer />
      <FloatingCallButton />
      <BottomNavigation />
    </div>
  )
}
