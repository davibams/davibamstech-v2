import Image from "next/image";
import Link from "next/link";

type Service = {
  title: string;
  description: string;
  image: string;
};

const services: Service[] = [
  {
    title: "Professional Business Landing Pages",
    description: "Modern landing pages that build trust and convert visitors into customers.",
    image: "/services/business-landing.webp",
  },
  {
    title: "Mobile App Development (Android)",
    description: "Android apps with clean UI/UX, scalable structure, and admin-ready flow.",
    image: "/services/mobile-app.webp",
  },
  {
    title: "Real Estate Websites",
    description: "Property listing websites with lead capture and inquiry management.",
    image: "/services/real-estate.webp",
  },
  {
    title: "E-commerce / Sales Websites",
    description: "Sales websites for products/services with smooth checkout-ready structure.",
    image: "/services/ecommerce.webp",
  },
  {
    title: "Business Email Platform / Setup",
    description: "Professional business email presence and setup guidance for your brand.",
    image: "/services/business-email.webp",
  },
  {
    title: "Website Design & Development",
    description: "Responsive, SEO-friendly websites that look premium on every device.",
    image: "/services/web-design.webp",
  },
  {
    title: "Custom Software Solutions",
    description: "Dashboards and custom web apps that solve real operational problems.",
    image: "/services/custom-software.webp",
  },
];

function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-6xl px-4">{children}</div>;
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-neutral-200 bg-white/70 px-3 py-1 text-xs font-medium text-neutral-700 backdrop-blur">
      {children}
    </span>
  );
}

export default function Page() {
  const phone = "07013177039";
  const email = "davibams@gmail.com";
  const whatsapp = "https://wa.me/2347013177039";

  return (
    <main className="bg-white text-neutral-900">
      {/* Top bar */}
      <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/75 backdrop-blur">
        <Container>
          <div className="flex items-center justify-between py-4">
            <Link href="/" className="text-lg font-extrabold tracking-tight">
              Davibams<span className="text-blue-600">Tech</span>
            </Link>

            <nav className="hidden items-center gap-7 md:flex">
              <a href="#services" className="text-sm font-medium text-neutral-700 hover:text-neutral-900">
                Services
              </a>
              <a href="#work" className="text-sm font-medium text-neutral-700 hover:text-neutral-900">
                Work
              </a>
              <Link href="/about" className="text-sm font-medium text-neutral-700 hover:text-neutral-900">
                About
              </Link>
              <a
                href={whatsapp}
                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-95"
              >
                WhatsApp
              </a>
            </nav>

            <a
              href={whatsapp}
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-95 md:hidden"
            >
              WhatsApp
            </a>
          </div>
        </Container>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* soft background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="absolute -bottom-24 right-10 h-72 w-[42rem] rounded-full bg-indigo-500/10 blur-3xl" />
        </div>

        <Container>
          <div className="grid gap-10 py-14 md:grid-cols-2 md:items-center md:py-20">
            <div>
              <Badge>Web Solutions • Schools • Businesses • Organizations</Badge>

              <h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-6xl">
                Build a professional online presence that people trust.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-7 text-neutral-600 md:text-lg">
                Davibams Tech Solutions builds clean websites, business landing pages, school platforms,
                and custom dashboards — designed for speed, credibility, and growth.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#services"
                  className="rounded-2xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95"
                >
                  View Services
                </a>
                <a
                  href="#contact"
                  className="rounded-2xl border border-neutral-200 bg-white px-6 py-3 text-sm font-semibold text-neutral-900 shadow-sm hover:bg-neutral-50"
                >
                  Get a Quote
                </a>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3 text-sm">
                <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
                  <p className="font-semibold">Fast Delivery</p>
                  <p className="mt-1 text-neutral-600">Clean & focused</p>
                </div>
                <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
                  <p className="font-semibold">Mobile-first</p>
                  <p className="mt-1 text-neutral-600">Responsive UI</p>
                </div>
                <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
                  <p className="font-semibold">Credibility</p>
                  <p className="mt-1 text-neutral-600">Trust-building</p>
                </div>
              </div>
            </div>

            {/* Hero preview (crisper presentation) */}
            <div className="rounded-[28px] border border-neutral-200 bg-white p-3 shadow-sm">
              <div className="relative overflow-hidden rounded-[22px] bg-neutral-100">
                <div className="relative aspect-[16/10]">
                  <Image
                    src="/services/business-landing.webp"
                    alt="Business landing page preview"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    quality={95}
                  />
                </div>
              </div>

              <div className="px-2 pt-4">
                <p className="text-sm font-semibold">Professional landing pages</p>
                <p className="mt-1 text-sm text-neutral-600">
                  Clean UI that makes customers take you seriously.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Services */}
      <section id="services" className="border-t border-neutral-200 bg-neutral-50">
        <Container>
          <div className="py-14 md:py-20">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Services</h2>
                <p className="mt-2 max-w-2xl text-neutral-600">
                  Clear, modern solutions built to improve credibility, efficiency, and growth.
                </p>
              </div>
              <a
                href="#contact"
                className="inline-flex w-fit items-center justify-center rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95"
              >
                Start a Project
              </a>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <div
                  key={s.title}
                  className="group overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] bg-neutral-100">
                    <Image
                      src={s.image}
                      alt={`${s.title} preview`}
                      fill
                      className="object-cover transition group-hover:scale-[1.02]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      quality={95}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-0 transition group-hover:opacity-100" />
                  </div>

                  <div className="p-6">
                    <h3 className="text-base font-semibold">{s.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-neutral-600">{s.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Work */}
      <section id="work" className="border-t border-neutral-200 bg-white">
        <Container>
          <div className="py-14 md:py-20">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Selected Solutions</h2>
            <p className="mt-2 max-w-2xl text-neutral-600">
              Examples of solutions we build for schools, businesses, and organizations.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "CBT Examination System",
                  text: "Timed exams, auto-grading, result generation and admin management.",
                },
                {
                  title: "Student Management Dashboard",
                  text: "Authentication-based admin panels for managing student data and workflows.",
                },
                {
                  title: "Real Estate Website",
                  text: "Listings, inquiries, and clean property presentation that converts.",
                },
              ].map((item) => (
                <div key={item.title} className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
                  <p className="font-semibold">{item.title}</p>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-neutral-200 bg-neutral-950 text-white">
        <Container>
          <div className="py-14 md:py-20">
            <div className="grid gap-10 md:grid-cols-2 md:items-start">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Let’s work together</h2>
                <p className="mt-3 max-w-xl text-white/80">
                  Tell me what you want to build. I’ll respond with the best approach and a clear quote.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={whatsapp}
                    className="rounded-2xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:opacity-95"
                  >
                    WhatsApp Me
                  </a>
                  <a
                    href={`mailto:${email}`}
                    className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    Email Me
                  </a>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <p className="text-sm font-semibold text-white/80">Phone</p>
                  <p className="mt-2 text-lg font-semibold">{phone}</p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <p className="text-sm font-semibold text-white/80">Email</p>
                  <p className="mt-2 text-lg font-semibold">{email}</p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <p className="text-sm font-semibold text-white/80">Location</p>
                  <p className="mt-2 text-lg font-semibold">Nigeria</p>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-white/10 pt-8 text-center text-sm text-white/60">
              © {new Date().getFullYear()} Davibams Tech Solutions. All rights reserved.
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}