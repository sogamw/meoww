import { Heart } from 'lucide-react'

export function MessageCard() {
  return (
    <section className="py-12 md:py-16">
      <div className="container px-4">
        <div className="relative mx-auto max-w-5xl rounded-3xl bg-accent/50 p-8 md:p-12 border border-primary/10">
          {/* Decorative hearts */}
          <Heart className="absolute top-6 right-6 h-8 w-8 fill-primary/20 text-primary/20" />
          <Heart className="absolute bottom-6 left-6 h-8 w-8 fill-primary/20 text-primary/20" />
          
          <div className="grid gap-8 md:grid-cols-[auto,1fr] items-center">
            {/* Illustration */}
            <div className="flex justify-center md:justify-start">
              <img 
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/719d158822e67bff1c6ea0571c70665a-iaCyIOXgCjXl1iqKdv97pPhrNB3eCW.jpg"
                alt="پیام محبت"
                className="w-64 h-auto"
              />
            </div>

            {/* Text Content */}
            <div className="space-y-4 text-center md:text-right">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground flex items-center justify-center md:justify-start gap-2">
                پیام محبت
                <Heart className="h-7 w-7 fill-primary text-primary" />
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-foreground/80">
                "تو یه نفر تنها یک بدن نیستی، تو احساس، تو رویا، تو امید است. درویت یک قلب می‌بیند که هر روز برای تو می‌خنگد. خود را دوست بدار، چون تو شایسته‌ی محبت‌های جهان هستی."
              </p>
              <p className="text-sm md:text-base text-primary font-medium">
                - سامانه سلامت زنان
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
