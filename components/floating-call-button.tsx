import { Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function FloatingCallButton() {
  return (
    <Button
      size="lg"
      className="fixed bottom-24 left-6 z-40 h-14 w-14 rounded-full bg-primary hover:bg-primary/90 shadow-xl hover:shadow-2xl transition-all"
      aria-label="تماس با ما"
    >
      <Phone className="h-6 w-6 text-primary-foreground" />
    </Button>
  )
}
