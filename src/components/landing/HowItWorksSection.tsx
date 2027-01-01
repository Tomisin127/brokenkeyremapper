import { Keyboard, SlidersHorizontal, Type } from "lucide-react";
import SectionHeading from "./SectionHeading";
const steps = [
  {icon:Keyboard,title:"Pick a key that works",description:"Choose a working key you can comfortably press. It becomes the stand-in for your broken keys."},
  {icon:SlidersHorizontal,title:"Choose the missing letters",description:"Tell Pro which letters that key should cover. Map several broken characters to one working key."},
  {icon:Type,title:"Get back to typing",description:"Type normally. Pro uses the surrounding word to predict the letter you meant. Cycle the choices if it guesses wrong."},
];
export default function HowItWorksSection(){return <section id="how-it-works" className="section-space page-width"><SectionHeading label="A simpler workaround" title="Your next sentence starts here.">No new keyboard. No complicated routine. Just a small change to the keys you already have.</SectionHeading><ol className="grid gap-5 md:grid-cols-3">{steps.map((s,i)=><li key={s.title} className="quiet-card"><div className="mb-8 flex items-center justify-between"><span className="font-mono text-xs text-muted-foreground">0{i+1}</span><s.icon className="h-5 w-5 text-primary"/></div><h3 className="mb-3 text-xl font-medium">{s.title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{s.description}</p></li>)}</ol></section>}
