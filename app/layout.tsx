import type { Metadata, Viewport } from 'next'
import { Gabarito, Hanken_Grotesk } from 'next/font/google'
import Link from 'next/link'
import { CoffeeIcon } from '@/components/CoffeeIcon'
import { LogoMark, LogoWord } from '@/components/Logo'
import { ReminderWatcher } from '@/components/ReminderWatcher'
import { COFFEE_URL } from '@/lib/site'
import './globals.css'
import { Analytics } from '@vercel/analytics/next'

const gabarito = Gabarito({ variable: '--font-gabarito', subsets: ['latin'] })
const hanken = Hanken_Grotesk({ variable: '--font-hanken', subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'PapelessPH: government papers, less stress',
    template: '%s | PapelessPH',
  },
  description:
    'Checklists ng requirements para sa passport, NBI, PSA, National ID at iba pang government papers sa Pilipinas, may kasamang reminders.',
}

export const viewport: Viewport = { themeColor: '#dcebfa' }

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="fil"
      className={`${gabarito.variable} ${hanken.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <header className="site-header mx-auto flex w-full max-w-5xl items-center justify-between gap-1 px-4 py-4">
          <Link
            href="/"
            aria-label="PapelessPH, home"
            className="flex min-h-11 items-center gap-1"
          >
            <LogoMark className="size-9 shrink-0 min-[400px]:size-11" />
            <LogoWord className="h-5 w-auto max-[359px]:hidden min-[400px]:h-6 sm:h-7" />
          </Link>
          <nav className="flex font-bold min-[400px]:gap-1">
            <Link
              href="/papers"
              className="flex min-h-11 items-center rounded-lg px-2 underline-offset-4 hover:underline min-[400px]:px-3"
            >
              Papers
            </Link>
            <Link
              href="/reminders"
              className="flex min-h-11 items-center rounded-lg px-2 underline-offset-4 hover:underline min-[400px]:px-3"
            >
              Reminders
            </Link>
            <Link
              href="/about"
              className="flex min-h-11 items-center rounded-lg px-3 underline-offset-4 hover:underline max-sm:hidden"
            >
              About
            </Link>
          </nav>
        </header>
        <main className="site-main mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 pb-12">
          {children}
          <Analytics />
        </main>
        <footer className="border-t-[1.5px] border-line bg-paper">
          <nav
            aria-label="Tungkol sa site"
            className="mx-auto flex w-full max-w-5xl items-center justify-center gap-6 px-4 py-2 font-bold"
          >
            <Link
              href="/about"
              className="flex min-h-11 items-center underline-offset-4 hover:underline"
            >
              About
            </Link>
            <a
              href={COFFEE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-2 underline-offset-4 hover:underline"
            >
              <CoffeeIcon />
              Buy me a coffee
            </a>
          </nav>
        </footer>
        <ReminderWatcher />
      </body>
    </html>
  )
}
