import { createFileRoute } from '@tanstack/react-router'
import {m} from '@/paraglide/messages'
export const Route = createFileRoute('/about')({
  component: RouteComponent,
})

function RouteComponent() {
  const {locale} = Route.useParams()
  const currentLocale = locale || 'en'

  const content = {
    en: { title: 'About Us', description: 'This is the about page.' },
    es: { title: 'Sobre Nosotros', description: 'Esta es la página de información.' },
    fr: { title: 'À Propos', description: 'Ceci est la page à propos.' },
    cn: { title: '关于我们', description: '这是关于页面。' },
    tw: { title: '關於我們', description: '這是關於頁面。' },
    hk: { title: '關於我們', description: '這是關於頁面。' },
  } as const

  type Locale = keyof typeof content
  const resolvedLocale: Locale = (currentLocale in content ? currentLocale : 'en') as Locale

  return <div>
    <h1>Hello "{content[resolvedLocale].title}"!</h1>
    <p>{m.about_title()}</p>
    </div>
}
