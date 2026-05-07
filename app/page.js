import Link from "next/link";
import {
  Activity,
  Ambulance,
  ChevronRight,
  Clock3,
  HeartPulse,
  Pill,
  ShieldCheck,
  Stethoscope,
  TestTubeDiagonal,
  Truck,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const services = [
  {
    title: "Medicine Ordering",
    description: "Browse trusted medicines and place orders in minutes.",
    icon: Pill,
    href: "/medicines",
  },
  {
    title: "Upload Prescription",
    description: "Upload your doctor prescription and get verified quickly.",
    icon: Upload,
    href: "/upload",
  },
  {
    title: "Lab Booking",
    description: "Book pathology tests from top nearby partner labs.",
    icon: TestTubeDiagonal,
    href: "/labs",
  },
  {
    title: "Emergency Medicine",
    description: "Priority medicine support for urgent health situations.",
    icon: Ambulance,
    href: "/orders",
  },
  {
    title: "Health Checkups",
    description: "Preventive health packages tailored for all age groups.",
    icon: HeartPulse,
    href: "/checkups",
  },
  {
    title: "Fast Delivery",
    description: "Reliable doorstep medicine delivery with live tracking.",
    icon: Truck,
    href: "/orders",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-linear-to-b from-sky-100 via-blue-100 to-cyan-50 text-slate-900">
      <div className="pointer-events-none absolute -left-24 top-16 h-64 w-64 rounded-full bg-cyan-300/40 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-blue-400/35 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-sky-300/35 blur-3xl" />

      <header className="sticky top-0 z-20 border-b border-white/35 bg-white/35 backdrop-blur-xl">
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="rounded-2xl bg-blue-500 p-2 text-white shadow-lg shadow-blue-500/30">
              <Stethoscope className="size-5" />
            </div>
            <div>
              <p className="text-lg font-bold tracking-tight">MediFast</p>
              <p className="text-xs text-slate-600">Healthcare, faster and safer</p>
            </div>
          </div>

          <div className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
            <a href="#services" className="transition-colors hover:text-blue-700">
              Services
            </a>
            <a href="#modules" className="transition-colors hover:text-blue-700">
              Modules
            </a>
            <a href="#footer" className="transition-colors hover:text-blue-700">
              Contact
            </a>
          </div>

          <div className="flex items-center gap-2">
            <Button
              asChild
              variant="outline"
              className="rounded-2xl border-white/50 bg-white/50 backdrop-blur-sm hover:bg-white/70"
            >
              <Link href="/login">Login</Link>
            </Button>
            <Button
              asChild
              className="rounded-2xl bg-blue-600 text-white hover:bg-blue-700"
            >
              <Link href="/register">Get Started</Link>
            </Button>
          </div>
        </nav>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 py-10 sm:px-6 lg:gap-16 lg:px-8 lg:py-14">
        <section className="grid items-center gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-2xl border border-white/45 bg-white/45 px-4 py-2 text-xs font-semibold text-blue-800 backdrop-blur-xl">
              <ShieldCheck className="size-4" />
              Secure and trusted healthcare platform
            </span>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Premium digital healthcare for modern families.
            </h1>
            <p className="max-w-xl text-base text-slate-700 sm:text-lg">
              MediFast connects medicine ordering, prescription upload, lab
              booking, and emergency care in one seamless, beginner-friendly
              experience.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-500/30 transition-transform hover:-translate-y-0.5 hover:bg-blue-700"
              >
                <Link href="/medicines">
                  Order Medicines <ChevronRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-2xl border-white/50 bg-white/55 backdrop-blur-sm transition-transform hover:-translate-y-0.5 hover:bg-white/75"
              >
                <Link href="/upload">Upload Prescription</Link>
              </Button>
            </div>
          </div>

          <Card className="rounded-2xl border-white/50 bg-white/45 backdrop-blur-2xl shadow-xl shadow-sky-900/10 transition-transform duration-300 hover:-translate-y-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base text-slate-900">
                <Activity className="size-4 text-blue-700" />
                Live Care Overview
              </CardTitle>
              <CardDescription className="text-slate-600">
                One dashboard for pharmacies, labs, emergency support, and order
                tracking.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              {[
                "Verified medicines from licensed stores",
                "Same-day delivery in select local zones",
                "Smart reminders for follow-up checkups",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/50 bg-white/60 p-3 text-sm text-slate-700"
                >
                  {item}
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        <section id="services" className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Services Grid
            </h2>
            <span className="inline-flex items-center gap-1 rounded-2xl border border-white/50 bg-white/50 px-3 py-1.5 text-xs font-medium text-slate-700 backdrop-blur-lg">
              <Clock3 className="size-3.5 text-blue-700" />
              Built for fast local care
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <Link key={service.title} href={service.href} className="group">
                  <Card className="h-full rounded-2xl border-white/45 bg-white/45 backdrop-blur-2xl shadow-lg shadow-sky-900/10 transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300/70 hover:shadow-xl hover:shadow-blue-500/15">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3 text-base text-slate-900">
                        <span className="rounded-2xl bg-blue-500/15 p-2 text-blue-700 transition-colors group-hover:bg-blue-500/25">
                          <Icon className="size-4" />
                        </span>
                        {service.title}
                      </CardTitle>
                      <CardDescription className="text-slate-600">
                        {service.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
                        Explore module <ChevronRight className="size-3.5" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>

        <section id="modules" className="grid gap-4 md:grid-cols-2">
          {[
            {
              title: "Medicine Ordering",
              text: "Quickly add medicines to cart and checkout with transparent pricing.",
            },
            {
              title: "Upload Prescription",
              text: "Upload your prescription image and receive pharmacist guidance.",
            },
            {
              title: "Lab Booking",
              text: "Schedule tests from trusted pathology centers near your location.",
            },
            {
              title: "Emergency Medicine",
              text: "Prioritized request flow for urgent medicine requirements.",
            },
            {
              title: "Health Checkups",
              text: "Explore preventive care packages and wellness screening plans.",
            },
            {
              title: "Fast Delivery",
              text: "Track every order with ETA updates and consistent local fulfillment.",
            },
          ].map((module) => (
            <Card
              key={module.title}
              className="rounded-2xl border-white/45 bg-white/50 backdrop-blur-2xl shadow-lg shadow-sky-900/10 transition-transform duration-300 hover:-translate-y-1"
            >
              <CardHeader>
                <CardTitle className="text-base text-slate-900">
                  {module.title}
                </CardTitle>
                <CardDescription className="text-slate-600">
                  {module.text}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </section>
      </main>

      <footer
        id="footer"
        className="relative z-10 mt-4 border-t border-white/35 bg-white/35 backdrop-blur-xl"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-4 px-4 py-6 text-sm text-slate-700 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} MediFast. Healthcare made simple.</p>
          <div className="flex items-center gap-4">
            <Link className="hover:text-blue-700" href="/admin">
              Admin Dashboard
            </Link>
            <Link className="hover:text-blue-700" href="/orders">
              Track Orders
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
