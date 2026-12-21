import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  Check,
  Monitor,
  Mouse,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "EAGLE | Technology, Elevated.",
  description:
    "Discover technology that moves with you. Explore laptops, audio, wearables, and everyday essentials at EAGLE.",
};


const categories = [
  {
    name: "Laptops",
    number: "01",
    description: "Power your next big idea.",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Audio",
    number: "02",
    description: "Find your own frequency.",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Wearables",
    number: "03",
    description: "Stay connected to your day.",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85"
  },
  {
    name: "Accessories",
    number: "04",
    description: "The details make the difference.",
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=85"
  },
];

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#fafaf8] font-sans text-[#20322a] selection:bg-[#d0ed98] [&_a]:outline-offset-4">

      <main className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* HERO SECTION */}
        <section id="top" className="relative grid min-h-[620px] items-center gap-8 py-12 lg:grid-cols-[0.95fr_1.05fr] lg:py-16">

          <div className="relative z-10">

            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-9 bg-[#63893d]" />
              <p className="text-[10px] font-bold tracking-[0.25em] text-[#63893d]">
                THE FUTURE LOOKS GOOD
              </p>
            </div>

            <h1 className="max-w-2xl text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.94] font-semibold tracking-[-0.075em]">
              Make room
              <br />
              for
              <span className="font-serif font-normal italic text-[#63893d]">
                {" "}better.
              </span>
            </h1>

            <p className="mt-8 max-w-md text-sm leading-8 text-[#747d70] sm:text-base">
              Technology should make life feel easier, smarter, and more
              inspiring. Discover the devices that make every day better.
            </p>

            <div className="mt-9">

              <a
                href="#categories"
                className="group inline-flex items-center gap-8 rounded-full bg-[#20322a] px-7 py-4 text-sm font-medium text-white transition-all hover:bg-[#63893d]"
              >
                Explore Collection
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

            </div>

            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-[11px] text-[#747d70]">

              <span className="flex items-center gap-2">
                <Check size={14} className="text-[#63893d]" />
                Carefully selected
              </span>

              <span className="flex items-center gap-2">
                <Check size={14} className="text-[#63893d]" />
                Made for everyday
              </span>

            </div>

          </div>

          {/* HERO IMAGE */}

          <div className="relative min-h-[430px] sm:min-h-[530px]">

            <div className="absolute inset-5 rounded-[45%_45%_18%_18%] bg-[#e9efdf] sm:inset-8" />

            <div className="absolute right-0 top-3 z-10 rounded-full bg-[#d0ed98] px-5 py-3 text-[10px] font-bold tracking-[0.15em] shadow-sm sm:right-5 sm:top-8">
              EAGLE SELECTION
            </div>

            <div className="absolute left-0 top-12 z-10 rounded-2xl border border-[#e4e9dc] bg-[#fafaf8]/90 p-4 shadow-sm backdrop-blur-md sm:left-3 sm:top-20">

              <p className="text-[9px] font-semibold tracking-[0.17em] text-[#7c856f]">
                OUR PHILOSOPHY
              </p>

              <p className="mt-1 text-sm font-semibold">
                Technology, elevated.
              </p>

            </div>

            <Image
              src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85"
              alt="Premium wireless headphones"
              width={850}
              height={850}
              unoptimized
              priority
              className="absolute inset-0 m-auto h-[85%] w-[85%] rounded-[45%_45%_18%_18%] object-cover mix-blend-multiply"
            />

            <div className="absolute bottom-5 left-5 z-10 rounded-2xl bg-[#20322a] p-5 text-white sm:bottom-12 sm:left-0">

              <p className="text-[9px] tracking-[0.18em] text-[#d0ed98]">
                IN THE SPOTLIGHT
              </p>

              <p className="mt-2 text-lg font-semibold">
                Sony WH-1000XM5
              </p>

              <a
                href="#categories"
                className="mt-3 inline-flex items-center gap-2 text-xs text-[#d0ed98] hover:text-white"
              >
                Discover product
                <ArrowRight size={14} />
              </a>

            </div>

          </div>

        </section>

        {/* BRAND STRIP */}

        <section className="border-y border-[#e6e9e0] py-8">

          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5 sm:justify-between">

            <p className="w-full text-center text-[9px] font-bold tracking-[0.2em] text-[#899083] sm:w-auto sm:text-left">
              BRANDS THAT MOVE US
            </p>

            <span className="text-xl font-semibold tracking-tight text-[#697266]">
              Apple
            </span>

            <span className="text-lg font-extrabold tracking-[-0.04em] text-[#697266]">
              SAMSUNG
            </span>

            <span className="font-serif text-xl font-bold tracking-widest text-[#697266]">
              SONY
            </span>

            <span className="text-xl font-bold tracking-tight text-[#697266]">
              logitech
            </span>

            <span className="text-xl font-extrabold italic text-[#697266]">
              JBL
            </span>

          </div>

        </section>

        {/* CATEGORIES */}

        <section
          id="categories"
          aria-labelledby="categories-title"
          className="scroll-mt-8 py-20 sm:py-24"
        >

          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">

            <div>

              <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#63893d]">
                FIND YOUR NEXT FAVORITE
              </p>

              <h2
                id="categories-title"
                className="text-3xl font-semibold tracking-[-0.055em] sm:text-5xl"
              >
                Explore by category.
              </h2>

            </div>

            <p className="max-w-xs text-sm leading-7 text-[#747d70]">
              A thoughtful collection of everyday technology, made to fit
              the way you live.
            </p>

          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {categories.map((category) => (

              <div
                key={category.name}
                className="relative min-h-[340px] overflow-hidden rounded-2xl bg-[#e9efdf]"
              >

                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#17241e]/80 via-transparent to-transparent" />

                <div className="absolute left-5 top-5 flex size-9 items-center justify-center rounded-full border border-white/50 text-xs font-medium text-white backdrop-blur-sm">
                  {category.number}
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">

                  <p className="mb-2 text-[10px] tracking-[0.15em] text-[#d0ed98]">
                    {category.description}
                  </p>

                  <div className="flex items-center justify-between">

                    <h3 className="text-2xl font-semibold tracking-tight">
                      {category.name}
                    </h3>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </section>

        {/* PROMOTIONAL SECTION */}

        <section className="relative grid overflow-hidden rounded-[28px] bg-[#20322a] text-white lg:grid-cols-[1fr_0.9fr]">

          <div className="relative z-10 px-7 py-14 sm:px-12 sm:py-16">

            <p className="mb-6 text-[10px] font-bold tracking-[0.22em] text-[#d0ed98]">
              MAKE IT YOURS
            </p>

            <h2 className="max-w-lg text-4xl leading-[1.08] font-semibold tracking-[-0.06em] sm:text-6xl">
              Your space.
              <br />
              Your style.
              <br />
              <span className="font-serif font-normal italic text-[#d0ed98]">
                Your technology.
              </span>
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-7 text-[#c0cabe]">
              Build a setup that inspires you. From powerful devices to
              thoughtful everyday essentials, find what makes your space
              yours.
            </p>

            <a
              href="#categories"
              className="mt-8 inline-flex items-center gap-6 rounded-full bg-[#d0ed98] px-6 py-4 text-xs font-semibold text-[#20322a] transition-colors hover:bg-white"
            >
              Discover the essentials
              <ArrowUpRight size={17} />
            </a>

          </div>

          <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden bg-[#2b4035]">

            <div className="absolute size-[380px] rounded-full border border-[#52634b]" />

            <div className="absolute size-[270px] rounded-full border border-[#52634b]" />

            <div className="relative rotate-[-7deg] rounded-3xl border border-[#627259] bg-[#314939] p-8 shadow-2xl">

              <Monitor
                size={145}
                strokeWidth={0.7}
                className="text-[#d0ed98]"
              />

              <div className="mt-6 flex items-center justify-between text-[#b9c7ac]">

                <span className="h-3 w-24 rounded border border-[#849773]" />

                <Mouse size={25} strokeWidth={1} />

              </div>

            </div>

            <span className="absolute right-10 top-10 rotate-12 rounded-2xl border border-[#728566] bg-[#3c5140] p-5">
              <AudioLines size={32} className="text-[#d0ed98]" />
            </span>

            <span className="absolute bottom-9 left-9 -rotate-12 rounded-2xl border border-[#728566] bg-[#3c5140] p-4">
              <Smartphone size={30} className="text-[#d0ed98]" />
            </span>

          </div>

        </section>

        {/* WHY EAGLE */}

        <section
          id="why-eagle"
          aria-labelledby="why-title"
          className="scroll-mt-8 py-20 sm:py-24"
        >

          <div className="mx-auto mb-12 max-w-xl text-center">

            <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#63893d]">
              THE EAGLE DIFFERENCE
            </p>

            <h2
              id="why-title"
              className="text-3xl font-semibold tracking-[-0.055em] sm:text-5xl"
            >
              More than just technology.
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#747d70]">
              We believe the right technology should feel natural,
              reliable, and made for you.
            </p>

          </div>

          <div className="grid gap-10 sm:grid-cols-3">

            {[
              {
                icon: ShieldCheck,
                number: "01",
                title: "Quality comes first.",
                text: "Carefully selected products that bring quality and reliability to your everyday life.",
              },
              {
                icon: Sparkles,
                number: "02",
                title: "Brands worth knowing.",
                text: "Explore trusted names and discover technology that makes a difference.",
              },
              {
                icon: Zap,
                number: "03",
                title: "Simple by design.",
                text: "Find the right products for your needs and enjoy a smarter shopping experience.",
              },
            ].map(({ icon: Icon, number, title, text }) => (

              <div
                key={number}
                className="border-t border-[#dfe5d8] pt-6"
              >

                <div className="flex items-center justify-between">

                  <span className="text-xs font-semibold text-[#63893d]">
                    {number}
                  </span>

                  <Icon
                    size={24}
                    strokeWidth={1.3}
                    className="text-[#63893d]"
                  />

                </div>

                <h3 className="mt-6 text-lg font-semibold tracking-tight">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#747d70]">
                  {text}
                </p>

              </div>

            ))}

          </div>

        </section>

      </main>

    </div>
  );
}
