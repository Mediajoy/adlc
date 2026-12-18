import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="mx-auto flex min-h-svh w-full max-w-[96rem] flex-col px-6 sm:px-12 lg:px-16">
      <header className="pt-8 sm:pt-11">
        <p className="pb-5 text-sm font-semibold tracking-[0.18em] uppercase">
          ADLC Family
        </p>
        <Separator />
      </header>

      <main className="grid flex-1 items-center gap-10 py-12 md:grid-cols-[1.15fr_1fr] md:gap-8 lg:py-16">
        <div className="md:py-12">
          <h1 className="font-display text-[clamp(4rem,9vw,9rem)] leading-[0.83] tracking-[-0.035em]">
            Coming
            <br />
            <em className="font-normal text-[#395647]">soon.</em>
          </h1>
          <p className="mt-7 max-w-xs text-base leading-relaxed text-muted-foreground sm:mt-9 sm:text-lg">
            We’re getting the ADLC Family website ready. Check back soon.
          </p>
        </div>

        <div aria-hidden="true" className="arch-panel">
          <div className="arch arch-outer" />
          <div className="arch arch-middle" />
          <div className="arch arch-inner" />
        </div>
      </main>
    </div>
  );
}
