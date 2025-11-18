import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <Button 
          size="lg"
          className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-8"
        >
          شروع کنین
        </Button>
        
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-primary">سلامت زنان</span>
          <Heart className="h-7 w-7 fill-primary text-primary" />
        </div>
      </div>
    </header>
  )
}
