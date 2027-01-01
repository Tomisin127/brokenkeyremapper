import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "./SectionHeading";
import { cycleDemoLetter, insertPrediction } from "@/lib/keyboard-demo";
export default function DemoSection() {
  const [text, setText] = useState("th");
  const [lastPosition, setLastPosition] = useState<number | null>(null);
  const [letter, setLetter] = useState<string | null>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const apply = (cycle = false) => {
    const field = input.current;
    if (!field) return;
    let next: string, caret: number;
    if (cycle && lastPosition !== null) {
      next = cycleDemoLetter(text, lastPosition); caret = lastPosition + 1; setLetter(next[lastPosition]);
    } else {
      const result = insertPrediction(text, field.selectionStart, field.selectionEnd);
      next = result.text; caret = result.caret; setLastPosition(result.position); setLetter(result.letter);
    }
    setText(next);
    requestAnimationFrame(()=>{field.focus(); field.setSelectionRange(caret, caret);});
  };
  const keyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key.toLowerCase() !== "x" || event.ctrlKey || event.altKey || event.metaKey || event.nativeEvent.isComposing) return;
    event.preventDefault(); apply(event.shiftKey);
  };
  return <section id="demo" className="section-space border-y border-border bg-card"><div className="page-width grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
    <div><SectionHeading label="Try it for yourself" title="One key. A few possibilities.">Imagine A, S and E have stopped working. Let X take their place. A little context helps pick the right letter.</SectionHeading><div className="flex items-center gap-3"><kbd className="keycap !h-12 !w-12 !text-lg">X</kbd><ArrowRight className="h-4 w-4 text-muted-foreground"/>{["A","S","E"].map(k=><kbd key={k} className="keycap !h-12 !w-12 !text-lg">{k}</kbd>)}</div><p className="mt-5 text-sm leading-relaxed text-muted-foreground">Try <span className="font-mono text-foreground">th + X = the</span>. Not the letter you wanted? Press <kbd className="keycap">Shift + X</kbd> to cycle through the choices.</p></div>
    <div className="rounded-2xl border border-border bg-background p-5 sm:p-7"><div className="mb-4 flex items-center justify-between gap-2"><label htmlFor="typing-demo" className="text-sm font-medium">Your typing playground</label><span className="rounded-full border border-border px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Simplified demo</span></div><textarea ref={input} id="typing-demo" value={text} onChange={e=>{setText(e.target.value);setLastPosition(null);setLetter(null);}} onKeyDown={keyDown} onSelect={()=>{const field=input.current;if(lastPosition !== null && field && (field.selectionStart !== lastPosition+1 || field.selectionEnd !== lastPosition+1)) setLastPosition(null);}} aria-describedby="demo-help" spellCheck={false} className="min-h-[150px] w-full resize-y rounded-xl border border-input bg-card p-5 font-mono text-xl leading-relaxed"/><div className="mt-3 flex flex-wrap items-center gap-2"><Button variant="outline" onClick={()=>apply()}>Press X</Button><Button variant="outline" disabled={lastPosition===null} onClick={()=>apply(true)}>Cycle letter</Button><Button variant="ghost" className="ml-auto" aria-label="Reset demo" onClick={()=>{setText("th");setLastPosition(null);setLetter(null);input.current?.focus();}}><RotateCcw/>Reset</Button></div><p role="status" className="mt-5 min-h-5 text-sm text-primary">{letter ? `X → ${letter.toUpperCase()}. Press Shift + X to choose another letter.` : "Ready when you are. Try pressing X."}</p><p id="demo-help" className="mt-2 text-xs leading-relaxed text-muted-foreground">A small built-in word list, not the full application. This demo runs entirely in your browser and doesn’t send your typing anywhere.</p></div>
  </div></section>;
}
