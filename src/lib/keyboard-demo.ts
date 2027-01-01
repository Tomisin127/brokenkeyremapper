export const DEMO_LETTERS = ["a", "s", "e"] as const;
const WORDS = ["the", "there", "these", "then", "them", "they", "tea", "team", "test", "hello", "help", "home", "have", "has", "hand", "happy", "same", "save", "said", "sand", "say", "see", "send", "set", "she", "sea", "sun", "some", "start", "cat", "can", "case", "car", "care", "make", "name", "read", "red", "rest", "use", "user", "was", "water", "we", "wear", "write"];
export function predictDemoLetter(text: string): string {
  const prefix = (text.match(/[a-z]+$/i)?.[0] ?? "").toLowerCase();
  if (!prefix) return "a";
  const score = (letter: string) => {
    const candidate = prefix + letter;
    return WORDS.reduce((total, word) => total + (word === candidate ? 100 : word.startsWith(candidate) ? 1 : 0), 0);
  };
  return [...DEMO_LETTERS].sort((a, b) => score(b) - score(a))[0];
}
export function insertPrediction(text: string, start: number, end: number) {
  const letter = predictDemoLetter(text.slice(0, start));
  return { text: text.slice(0, start) + letter + text.slice(end), position: start, letter, caret: start + 1 };
}
export function cycleDemoLetter(text: string, position: number) {
  const index = DEMO_LETTERS.indexOf(text[position]?.toLowerCase() as typeof DEMO_LETTERS[number]);
  if (index < 0) return text;
  return text.slice(0, position) + DEMO_LETTERS[(index + 1) % DEMO_LETTERS.length] + text.slice(position + 1);
}
