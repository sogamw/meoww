import { Share2, BookOpen, Heart, Bell, Hospital } from 'lucide-react'

const navItems = [
  { icon: Hospital, label: 'کلینیک' },
  { icon: Bell, label: 'توصیه روزانه' },
  { icon: Heart, label: 'خانه', isCenter: true },
  { icon: BookOpen, label: 'مقالات' },
  { icon: Share2, label: 'اشتراک تجربه' },
]

export function BottomNavigation() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg">
      <div className="flex items-center justify-around py-2 px-2">
        {navItems.map((item, index) => (
          <button
            key={index}
            className={`flex flex-col items-center justify-center gap-1 p-2 transition-colors hover:text-pink-500 ${
              item.isCenter ? 'relative -top-4' : ''
            }`}
          >
            {item.isCenter ? (
              <div className="rounded-full bg-gradient-to-br from-pink-400 to-pink-500 p-4 shadow-lg">
                <item.icon className="h-7 w-7 text-white fill-white" />
              </div>
            ) : (
              <>
                <item.icon className="h-5 w-5 text-gray-600" />
                <span className="text-xs text-gray-600">{item.label}</span>
              </>
            )}
          </button>
        ))}
      </div>
    </nav>
  )
}
