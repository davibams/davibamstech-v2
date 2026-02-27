import Link from "next/link";

function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-6xl px-4">{children}</div>;
}

export default function AboutPage() {
  const phone = "07013177039";
  const email = "davibams@gmail.com";

  return (
    <main className="bg-white text-neutral-900">
      <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/75 backdrop-blur">
        <Container>
          <div className="flex items-center justify-between py-4">
            <Link href="/" className="text-lg font-extrabold tracking-tight">
              Davibams<span className="text-blue-600">Tech</span>
            </Link>

            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-semibold hover:bg-neutral-50"
              >
                Back Home
              </Link>
              <a
                href="#contact"
                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
              >
                Contact
              </a>
            </div>
          </div>
        </Container>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-neutral-200">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />
        </div>

        <Container>
          <div className="py-14 md:py-20">
            <p className="text-sm font-semibold text-blue-700">About</p>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight md:text-5xl">
              Davibams Tech Solutions
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-neutral-600 md:text-lg">
              We are a technology-focused web development brand dedicated to building practical,
              scalable solutions for schools, businesses, and organizations.
            </p>
          </div>
        </Container>
      </section>

      {/* Content */}
      <section className="py-14 md:py-20">
        <Container>
          <div className="grid gap-10 md:grid-cols-2 md:items-start">
            <div className="rounded-3xl border border-neutral-200 bg-white p-7 shadow-sm">
              <h2 className="text-xl font-bold tracking-tight">Who We Are</h2>
              <p className="mt-3 text-sm leading-6 text-neutral-600">
                Davibams Tech Solutions specializes in designing and developing web applications that solve real problems.
                From CBT examination systems for schools to professional business and real estate websites, our goal is
                to deliver reliable digital tools that support growth and efficiency.
              </p>
            </div>

            <div className="rounded-3xl border border-neutral-200 bg-white p-7 shadow-sm">
              <h2 className="text-xl font-bold tracking-tight">What We Value</h2>
              <ul className="mt-4 space-y-3 text-sm text-neutral-700">
                <li>✅ Clean, modern UI that builds trust</li>
                <li>✅ Speed and performance</li>
                <li>✅ Practical solutions that solve real problems</li>
                <li>✅ Systems that can scale with your growth</li>
              </ul>
            </div>
          </div>

          <div className="mt-10">
            <h2 className="text-2xl font-bold tracking-tight">Our Work & Capabilities</h2>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {[
                {
                  title: "CBT Examination Platforms",
                  text: "Secure CBT systems with timing, auto-marking, and result management.",
                },
                {
                  title: "Student & Admin Portals",
                  text: "Authentication-based dashboards for managing student records and workflows.",
                },
                {
                  title: "Business & Real Estate Websites",
                  text: "Modern websites designed to present services, capture leads, and build credibility.",
                },
                {
                  title: "Custom Web Applications",
                  text: "Tailored solutions built to meet unique organizational requirements and long-term use.",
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
      <section id="contact" className="bg-neutral-950 py-14 text-white md:py-20">
        <Container>
          <h2 className="text-3xl font-extrabold tracking-tight">Let’s Build Something Useful</h2>
          <p className="mt-3 max-w-2xl text-white/80">
            If you’re looking for a reliable developer to build or maintain your web platform, we’re ready to help.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm font-semibold text-white/70">Phone</p>
              <p className="mt-2 text-lg font-semibold">{phone}</p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm font-semibold text-white/70">Email</p>
              <p className="mt-2 text-lg font-semibold">{email}</p>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8 text-center text-sm text-white/60">
            © {new Date().getFullYear()} Davibams Tech Solutions. All rights reserved.
          </div>
        </Container>
      </section>
    </main>
  );
}