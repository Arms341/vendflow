// VendFlow — public home page  v1.0.0  (S220)
// Shown at "/" to anyone who isn't signed in (see ProtectedRoute). Signed-in users go straight to the app.
// Screenshots in /public/screens are taken from the app running on demo data.
import { Link } from 'react-router-dom';
import {
  Snowflake, LogIn, Activity, BellRing, CreditCard, BarChart3, Truck, Users, Phone, Mail, ArrowRight,
} from 'lucide-react';

const BLUE = '#0074C8';

const FEATURES = [
  { icon: Activity, title: 'Every machine, live',
    text: 'See which machines are online, which are down, and what each one sold today, across every location.' },
  { icon: BellRing, title: 'Alerts before customers notice',
    text: 'Offline machines, low ice production, a door left open, low water pressure, a filter due, a card reader not answering.' },
  { icon: CreditCard, title: 'Card payments at the machine',
    text: 'A card terminal in the machine sends every sale and void back to the office. Set cash and card prices from your desk.' },
  { icon: BarChart3, title: 'Sales you can trust',
    text: 'Daily reports per machine, cash vs. card revenue, and every transaction with its card type and status.' },
  { icon: Truck, title: 'Routes and service',
    text: 'Plan driver routes, log service visits and restocks, and know when each machine was last touched.' },
  { icon: Users, title: 'Landowners and revenue share',
    text: 'Keep each location’s agreement in one place and work out what every landowner is owed.' },
];

const SHOTS = [
  { src: '/screens/alerts.webp', title: 'Alerts', text: 'Problems show up the moment a machine reports them, with the most urgent first.' },
  { src: '/screens/machines.webp', title: 'Your fleet', text: 'Every machine with its serial number, type, maker and model.' },
  { src: '/screens/reports.webp', title: 'Daily reports', text: 'What each machine made, and how much of it came in on cards.' },
  { src: '/screens/transactions.webp', title: 'Every card sale', text: 'Each sale with its amount, status, slot and card, so declines and voids are easy to find.' },
];

function SignIn({ className = '' }: { className?: string }) {
  return (
    <Link to="/login"
          className={'inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-90 ' + className}
          style={{ background: BLUE }}>
      <LogIn size={16} /> Sign in
    </Link>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Top bar: logo left, sign in right */}
      <header className="sticky top-0 z-20 border-b border-gray-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg" style={{ background: BLUE }}>
              <Snowflake size={19} className="text-white" />
            </span>
            <span className="leading-tight">
              <span className="block text-lg font-bold">VendFlow</span>
              <span className="hidden text-xs text-gray-500 sm:block">Ice &amp; vending fleet management</span>
            </span>
          </Link>
          <nav className="flex items-center gap-5">
            <a href="#features" className="hidden text-sm font-medium text-gray-600 hover:text-gray-900 md:inline">Features</a>
            <a href="#screens" className="hidden text-sm font-medium text-gray-600 hover:text-gray-900 md:inline">Screens</a>
            <a href="#contact" className="hidden text-sm font-medium text-gray-600 hover:text-gray-900 md:inline">Contact</a>
            <SignIn />
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-b from-sky-50 to-white">
        <div className="mx-auto max-w-6xl px-5 pb-10 pt-14 text-center md:pt-20">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider" style={{ color: BLUE }}>
            For ice, water and vending operators
          </p>
          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight md:text-5xl">
            Run your whole fleet from one screen
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
            VendFlow shows every machine, every sale and every problem as it happens, and puts a card terminal in
            each machine that reports straight back to your office.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-lg px-5 py-3 font-semibold text-white shadow"
               style={{ background: BLUE }}>
              Get a demo <ArrowRight size={18} />
            </a>
            <a href="#screens" className="rounded-lg border border-gray-300 bg-white px-5 py-3 font-semibold text-gray-800 hover:bg-gray-50">
              See the screens
            </a>
          </div>
          <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-xl border border-gray-200 shadow-2xl">
            <img src="/screens/dashboard.webp" alt="The VendFlow dashboard: machines online, net revenue, low slots and revenue by day"
                 className="block w-full" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-center text-3xl font-bold">Everything an operator checks, in one place</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl border border-gray-200 p-6">
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-sky-50">
                <Icon size={20} style={{ color: BLUE }} />
              </span>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-gray-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* The card reader at the machine */}
      <section className="bg-gradient-to-b from-white to-sky-50 py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2">
          <div className="mx-auto w-full max-w-sm">
            <img src="/screens/terminal.webp" alt="The VendFlow card reader showing cash and card prices for each bag of ice"
                 loading="lazy" className="w-full rounded-2xl shadow-2xl" />
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider" style={{ color: BLUE }}>At the machine</p>
            <h2 className="text-3xl font-bold">A card reader in every machine</h2>
            <p className="mt-4 text-lg text-gray-600">
              Customers pick a bag, tap their card and get their ice. The screen shows the cash and card price for every
              slot, so nobody is surprised at the machine.
            </p>
            <ul className="mt-6 space-y-3 text-gray-700">
              <li className="flex gap-3"><CreditCard size={20} className="mt-0.5 shrink-0" style={{ color: BLUE }} /> Tap, chip and phone wallets</li>
              <li className="flex gap-3"><Activity size={20} className="mt-0.5 shrink-0" style={{ color: BLUE }} /> Change prices from the office and the machine updates by itself</li>
              <li className="flex gap-3"><BarChart3 size={20} className="mt-0.5 shrink-0" style={{ color: BLUE }} /> Every sale and void shows up in VendFlow</li>
              <li className="flex gap-3"><Users size={20} className="mt-0.5 shrink-0" style={{ color: BLUE }} /> Put your own rewards offer on the screen</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Screens */}
      <section id="screens" className="bg-gray-50 py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center text-3xl font-bold">A look inside</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-gray-600">Screens from VendFlow running on sample data.</p>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {SHOTS.map((s) => (
              <figure key={s.title} className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <img src={s.src} alt={s.title} loading="lazy" className="block w-full border-b border-gray-100" />
                <figcaption className="p-5">
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="mt-1 text-sm text-gray-600">{s.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-4xl px-5 py-16 text-center">
        <h2 className="text-3xl font-bold">See it on your machines</h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">
          VendFlow is built and supported in Lubbock, Texas by West Texas Business Solutions. Call or email and we’ll
          walk you through it with your own locations.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a href="tel:+18067773502" className="inline-flex items-center gap-2 rounded-lg px-5 py-3 font-semibold text-white shadow"
             style={{ background: BLUE }}>
            <Phone size={18} /> (806) 777-3502
          </a>
          <a href="https://westtexasbusinesssolutions.com/#contact"
             className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-800 hover:bg-gray-50">
            <Mail size={18} /> Send us a message
          </a>
        </div>
        <p className="mt-8 text-sm text-gray-500">Already a customer? <Link to="/login" className="font-semibold" style={{ color: BLUE }}>Sign in</Link></p>
      </section>

      <footer className="border-t border-gray-100 py-6 text-center text-sm text-gray-500">
        © 2026 West Texas Business Solutions LLC · Lubbock, Texas ·{' '}
        <a href="https://westtexasbusinesssolutions.com" className="hover:text-gray-700">westtexasbusinesssolutions.com</a>
      </footer>
    </div>
  );
}
