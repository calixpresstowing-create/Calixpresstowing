export default function Page() {
  const services = [
    {
      title: "Jump Start Service",
      desc: "Quick battery jump start service to get your vehicle running and get you back on the road.",
    },
    {
      title: "Towing",
      desc: "Fast, dependable towing for breakdowns, stalled vehicles, accidents, and scheduled transport.",
    },
    {
      title: "Junk Car Removal",
      desc: "Removal service for unwanted, damaged, non-running, or old vehicles you need gone.",
    },
  ];

  const highlights = [
    "24/7 service",
    "Fast dispatch",
    "Professional drivers",
    "Upfront communication",
    "Local service you can trust",
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <div className="text-2xl font-black tracking-tight">CaliXpressTowing</div>
            <div className="text-sm text-slate-600">
              Fast towing. Clear service. Local support.
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#services" className="hover:text-slate-600">
              Services
            </a>
            <a href="#about" className="hover:text-slate-600">
              About
            </a>
            <a href="#contact" className="hover:text-slate-600">
              Contact
            </a>
            <a
              href="tel:+19493317514"
              className="rounded-2xl bg-slate-900 text-white px-4 py-2 hover:bg-slate-700 transition"
            >
              Call Now
            </a>
          </nav>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center rounded-full border border-slate-300 px-3 py-1 text-sm text-slate-700 mb-6">
            24/7 Towing and Roadside Assistance
          </div>

          <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-tight">
            Need a tow fast?
            <span className="block">We get you moving.</span>
          </h1>

          <p className="mt-6 text-lg text-slate-600 max-w-xl leading-8">
            CaliXpressTowing provides fast, dependable towing and roadside help for drivers
            who need real support without delays.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="tel:+19493317514"
              className="rounded-2xl bg-slate-900 text-white px-6 py-4 text-center font-semibold shadow-sm hover:bg-slate-700 transition"
            >
              Call for Immediate Service
            </a>
            <a
              href="#contact"
              className="rounded-2xl border border-slate-300 px-6 py-4 text-center font-semibold hover:bg-slate-50 transition"
            >
              Request a Quote
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {highlights.map((item) => (
              <span
                key={item}
                className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="rounded-[2rem] border border-slate-200 bg-slate-100 p-8 shadow-sm">
            <div className="rounded-[1.5rem] bg-slate-900 text-white p-8">
              <div className="text-sm uppercase tracking-[0.2em] text-slate-300">
                Dispatch Ready
              </div>
              <div className="mt-4 text-3xl font-black">
                Fast response across your service area
              </div>
              <p className="mt-4 text-slate-300 leading-7">
                From breakdowns to roadside emergencies, our team focuses on quick arrival
                times, professional handling, and clear updates.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/10 p-4">
                  <div className="text-2xl font-black">24/7</div>
                  <div className="text-sm text-slate-300">Availability</div>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <div className="text-2xl font-black">Local</div>
                  <div className="text-sm text-slate-300">Service coverage</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="max-w-2xl">
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              Services
            </div>
            <h2 className="mt-3 text-4xl font-black tracking-tight">
              Towing support built for real roadside problems
            </h2>
            <p className="mt-4 text-slate-600 leading-8">
              Every service is focused on speed, clear communication, and careful vehicle
              handling.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-xl font-bold">{service.title}</h3>
                <p className="mt-3 text-slate-600 leading-7">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-10 items-start"
      >
        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Why drivers choose us
          </div>
          <h2 className="mt-3 text-4xl font-black tracking-tight">
            You need help fast. We keep the process simple.
          </h2>
        </div>

        <div className="space-y-5 text-slate-600 leading-8 text-lg">
          <p>
            CaliXpressTowing is built around one goal, helping drivers get off the road
            safely and without confusion.
          </p>
          <p>
            We focus on fast dispatch, professional service, and updates that keep you
            informed from pickup to drop-off.
          </p>
          <p>
            Whether you need a jump start, a tow, or junk car removal, our team is ready to
            help.
          </p>
        </div>
      </section>

      <section id="contact" className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
              Contact
            </div>
            <h2 className="mt-3 text-4xl font-black tracking-tight">Get towing help now</h2>
            <p className="mt-4 text-slate-300 leading-8 max-w-xl">
              Call for immediate service or send a request for pricing, scheduling, or
              service-area questions.
            </p>

            <div className="mt-8 space-y-3 text-lg">
              <div>Phone: (949) 331-7514</div>
              <div>Email: calixpresstowing@gmail.com</div>
              <div>Service Area: Orange County and nearby areas</div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white text-slate-900 p-8 shadow-sm">
            <h3 className="text-2xl font-black">Request Service</h3>

            <div className="mt-6 grid gap-4">
              <input
                className="rounded-2xl border border-slate-300 px-4 py-3 outline-none"
                placeholder="Your name"
              />
              <input
                className="rounded-2xl border border-slate-300 px-4 py-3 outline-none"
                placeholder="Phone number"
              />
              <input
                className="rounded-2xl border border-slate-300 px-4 py-3 outline-none"
                placeholder="Vehicle and issue"
              />
              <textarea
                className="rounded-2xl border border-slate-300 px-4 py-3 min-h-[120px] outline-none"
                placeholder="Location and details"
              />
              <button className="rounded-2xl bg-slate-900 text-white px-6 py-4 font-semibold hover:bg-slate-700 transition">
                Submit Request
              </button>
            </div>

            <p className="mt-4 text-sm text-slate-500">
              Replace this form with your live contact form, CRM, or lead capture tool.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}