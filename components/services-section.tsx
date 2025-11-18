import { Heart } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const services = [
  {
    title: 'چرخه قاعدگی',
    description: 'نظارت بر چرخه قاعدگی و پیش‌بینی دقیق',
    icon: Heart,
  },
  {
    title: 'چرخه بارداری',
    description: 'طول مدت بارداری و نکات مهم',
    icon: Heart,
  },
  {
    title: 'مشاوره پزشک',
    description: 'ارتباط مستقیم با پزشکان متخصص',
    icon: Heart,
  },
  {
    title: 'سلامت نوجوان',
    description: 'آموزش و راهنمایی برای نوجوانان',
    icon: Heart,
  },
]

export function ServicesSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          خدمات ما
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/50">
              <CardContent className="p-6 text-center space-y-4">
                <div className="flex justify-center">
                  <div className="rounded-full bg-primary/10 p-4 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="h-10 w-10 text-primary fill-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
