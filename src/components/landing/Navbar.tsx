import { useState } from "react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Keyboard, Menu, Moon, Sun, X } from "lucide-react";
import { GUMROAD_URL } from "@/lib/site";
const links = [{label:"How it works",href:"#how-it-works"},{label:"Features",href:"#features"},{label:"Pricing",href:"#pricing"},{label:"FAQ",href:"#faq"}];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  return <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
    <a href="#main" className="sr-only rounded-md bg-card px-4 py-3 focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50">Skip to content</a>
    <div className="page-width flex h-20 items-center justify-between gap-3">
      <a href="#" aria-label="Broken Key Remapper home" className="flex items-center gap-2.5 text-sm font-semibold tracking-tight sm:text-base"><span className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/20 bg-accent"><Keyboard className="h-5 w-5 text-primary" aria-hidden="true" /></span><span>Broken Key Remapper<span className="ml-1 text-primary">Pro</span></span></a>
      <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">{links.map(l=><a key={l.href} href={l.href} className="text-sm text-muted-foreground hover:text-primary">{l.label}</a>)}</nav>
      <div className="flex items-center gap-2"><Button variant="ghost" size="icon" className="h-11 w-11" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} onClick={()=>setTheme(dark ? "light" : "dark")}>{dark ? <Sun/> : <Moon/>}</Button><Button asChild className="hidden sm:inline-flex"><a href={GUMROAD_URL} target="_blank" rel="noopener noreferrer">Buy license</a></Button><Button variant="ghost" size="icon" className="h-11 w-11 lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(!open)}>{open ? <X/> : <Menu/>}</Button></div>
    </div>
    {open && <nav id="mobile-navigation" aria-label="Mobile navigation" className="page-width flex flex-col gap-1 border-t border-border py-4 lg:hidden">{links.map(l=><a key={l.href} href={l.href} onClick={()=>setOpen(false)} className="rounded-md px-2 py-3 text-sm">{l.label}</a>)}<Button asChild className="mt-2"><a href={GUMROAD_URL} target="_blank" rel="noopener noreferrer">Buy license</a></Button></nav>}
  </header>;
}
