import { BookOpen, GraduationCap, Power, Plus, ArrowLeftRight, Wand2, PanelsTopLeft, Palette, FileDown } from "lucide-react";
import SectionHeading from "./SectionHeading";
const features = [
 {icon:BookOpen,title:"A dictionary that does the thinking",description:"A built-in dictionary and common letter pairs help choose the most likely letter from what you’ve already typed."},
 {icon:GraduationCap,title:"Learns the words you use",description:"A personal learning dictionary remembers your vocabulary over time. You can review and manage learned words."},
 {icon:Power,title:"On and off in a keypress",description:"Press F12 to turn remapping on or off. Your ordinary keyboard is always one keypress away."},
 {icon:Plus,title:"Add a key as you go",description:"Ctrl + F12 adds a key. Set up another stand-in without losing your place."},
 {icon:ArrowLeftRight,title:"You get the final say",description:"Hold Shift and press your mapped key to cycle through alternate letters when the first guess isn’t right."},
 {icon:Wand2,title:"A guided setup",description:"The setup wizard helps you add mappings and tune settings, without needing a technical background."},
 {icon:PanelsTopLeft,title:"A small, helpful overlay",description:"The floating prediction HUD shows the chosen letter and where the prediction came from."},
 {icon:Palette,title:"Make it comfortable",description:"Choose from multiple application themes to match your screen and your preferences."},
 {icon:FileDown,title:"Keep your setup with you",description:"Import and export your mappings and preferences when you move between machines."},
];
export default function FeaturesSection(){return <section id="features" className="section-space border-y border-border bg-card"><div className="page-width"><SectionHeading label="Thoughtful by design" title="Small features. A big relief.">Built for essays, emails, notes and all the ordinary things a broken key gets in the way of.</SectionHeading><div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{features.map(f=><div key={f.title}><f.icon className="mb-4 h-5 w-5 text-primary"/><h3 className="mb-2 text-lg font-medium">{f.title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{f.description}</p></div>)}</div></div></section>}
