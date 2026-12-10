import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { canonical, menuHighlights, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Desi Dhaba | Halal Pakistani & Indian Food in Marshall, TX",
  description:
    "Desi Dhaba is the halal Pakistani and Indian restaurant inside Cowboy Truck Stop 2 at 304 I-20 in Marshall, TX. Open 10 AM–10 PM daily. Call (903) 702-7918 or order at punjabidhabamarshall.com.",
  alternates: {
    canonical: canonical("/eat"),
  },
};

export default function EatPage() {
  return (
    <>
      <PageHero
        eyebrow="The kitchen"
        title="Desi Dhaba — Halal Pakistani & Indian Food in Marshall, TX"
        description="Halal Pakistani and Indian cooking inside Cowboy Truck Stop 2 — curries, biryani, paratha, and chai for drivers, families, and anyone who would rather eat a real plate than another bag of chips."
      />

      <section className="site-shell pb-12 md:pb-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Hours", site.restaurant.hours],
            ["Phone", site.restaurant.phone.display],
            ["Service", "Dine in · takeout · halal"],
            ["Inside", "Cowboy Truck Stop 2"],
          ].map(([label, value]) => (
            <div key={label} className="card px-5 py-5">
              <p className="text-[0.7rem] font-bold tracking-[0.16em] text-star uppercase">
                {label}
              </p>
              <p className="mt-2 text-cream">{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={`tel:${site.restaurant.phone.raw}`} className="btn btn-primary">
            Call {site.restaurant.phone.display}
          </a>
          <a
            href={site.restaurant.menuUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
          >
            View menu & order
          </a>
        </div>
      </section>

      <section className="border-y border-line bg-navy-mid/30">
        <div className="site-shell py-14 md:py-16">
          <p className="eyebrow">On the table</p>
          <h2 className="font-display mt-3 max-w-2xl text-3xl text-cream md:text-4xl">
            What people pull off I-20 for
          </h2>
          <p className="mt-4 max-w-2xl text-tan">
            This is a dhaba, not a white-tablecloth spot. Halal kitchen. Portions
            are built for people who have been driving. Ask what is hot today —
            the daily dal and the bread usually tell you everything you need to
            know.
          </p>

          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {menuHighlights.map((item) => (
              <li key={item.name} className="card p-6">
                <h3 className="font-display text-2xl text-cream">{item.name}</h3>
                <p className="mt-3 text-sm text-tan">{item.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="site-shell py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow">How it works</p>
            <h2 className="font-display mt-3 text-3xl text-cream">
              Sit down or take it with you
            </h2>
            <p className="mt-4 text-tan">
              Park, walk in, and order at the counter. Plenty of drivers eat in
              the lot. Locals call ahead for pickup or order online. If you want
              a recommendation, start with butter chicken or a paratha and chai —
              then work through the rest on the next trip.
            </p>
            <ul className="mt-6 space-y-3 text-cream">
              <li className="border-l-2 border-red pl-4">
                Open 10 AM – 10 PM every day
              </li>
              <li className="border-l-2 border-red pl-4">Halal Pakistani and Indian cooking</li>
              <li className="border-l-2 border-red pl-4">Vegetarian plates always on the board</li>
              <li className="border-l-2 border-red pl-4">Truck parking right outside</li>
            </ul>
            <a
              href={site.restaurant.menuUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-cream mt-8"
            >
              Menu & ordering at punjabidhabamarshall.com
            </a>
          </div>
          <aside className="card p-6 md:p-8">
            <p className="western-rule text-xs font-bold tracking-[0.2em] uppercase">
              Daily hours
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map(
                (day) => (
                  <li key={day} className="flex items-center justify-between border-b border-line pb-3">
                    <span className="text-tan">{day}</span>
                    <span className="text-cream">10:00 AM – 10:00 PM</span>
                  </li>
                ),
              )}
            </ul>
            <a
              href={`tel:${site.restaurant.phone.raw}`}
              className="btn btn-primary mt-8 w-full"
            >
              Call {site.restaurant.phone.display}
            </a>
            <p className="mt-4 text-center text-sm text-tan">
              Same lot as Cowboy Truck Stop 2 · 304 I-20, Marshall, TX 75672
            </p>
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
