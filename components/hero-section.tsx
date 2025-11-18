import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-accent/30 to-background py-16 md:py-24">
      <div className="container px-4">
        <div className="grid gap-8 md:grid-cols-2 items-center">
          {/* Text Content */}
          <div className="order-2 md:order-1 text-center md:text-right space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              سامانه جامع سلامت زنان
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              از دوران نوجوانی تا بزرگسالی، ما در کنار شما هستیم. سلامت و خوشبختی شما اولویت ما است.
            </p>
            <div>
              <Button 
                size="lg"
                className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-6 text-lg"
              >
                شروع کنین
                <ArrowLeft className="mr-2 h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Illustration */}
          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative w-full max-w-md">
              <img 
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ba9edddf1408b1ea57ba695eeeef8592-3eTGJYLhhN3vD6av5w4Y1tBc7FCH3W.jpg"
                alt="سلامت زنان"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
