import { ArrowRight, ArrowDown, Check, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GUMROAD_URL } from "@/lib/site";
import screenshot from "@/assets/remapper-interface-2027.jpg.asset.json";
const screenshotUrl = `https://brokenkeyremapper.lovable.app${screenshot.url}`;
export default function HeroSection() {
  return <section className="page-width grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.12fr_1fr] lg:gap-16">
    <div><div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground"><Monitor className="h-3.5 w-3.5 text-primary"/>Made for Windows. Made for your keyboard.</div>
      <h1 className="max-w-xl text-[46px] font-medium leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-[72px]">Keep typing,<br/>even with<br/><span className="text-primary">broken keys.</span></h1>
      <p className="mt-7 max-w-[470px] text-base leading-[1.8] text-muted-foreground sm:text-lg">One working key. Several missing letters. Broken Key Remapper Pro predicts the letter you mean, so a dead key doesn’t have to stop your day.</p>
      <div className="mt-8 flex flex-wrap gap-3"><Button asChild size="lg" className="h-12 px-6"><a href={GUMROAD_URL} target="_blank" rel="noopener noreferrer">Buy license <ArrowRight className="ml-2"/></a></Button><Button asChild variant="outline" size="lg" className="h-12 border-border bg-transparent px-5"><a href="#how-it-works">See how it works <ArrowDown className="ml-1"/></a></Button></div>
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">{["One-time purchase","Local prediction","No keyboard replacement"].map(t=><span key={t} className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary"/>{t}</span>)}</div>
    </div>
    <figure className="relative rounded-[24px] border border-border bg-secondary/55 p-5 sm:p-8"><div className="mb-5 flex items-center justify-between"><span className="text-xs font-medium text-muted-foreground">A little help for your everyday typing</span><span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10"><Check className="h-3.5 w-3.5 text-primary"/></span></div><img src={screenshotUrl} alt="Broken Key Remapper Pro showing remapping turned on, key mappings, setup wizard and Local, x402, Auto and Off prediction options" width="516" height="638" fetchPriority="high" className="w-full rounded-xl border border-border shadow-[0_12px_35px_-15px_hsl(var(--foreground)/0.2)]"/><figcaption className="mt-5 flex items-center justify-center gap-2 text-xs text-muted-foreground"><span className="h-1.5 w-1.5 rounded-full bg-primary"/>Your keyboard, with a second chance.</figcaption></figure>
  </section>;
}
