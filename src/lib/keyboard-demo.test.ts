import { describe, expect, it } from "vitest";
import { cycleDemoLetter, insertPrediction, predictDemoLetter } from "./keyboard-demo";
describe("simplified keyboard demo", () => {
  it("completes th + X as the", () => { expect(insertPrediction("th", 2, 2).text).toBe("the"); });
  it("chooses A, S or E from the word context", () => { expect(predictDemoLetter("c")).toBe("a"); expect(predictDemoLetter("wa")).toBe("s"); expect(predictDemoLetter("th")).toBe("e"); });
  it("cycles the same predicted letter through A, S and E", () => { expect(cycleDemoLetter("the", 2)).toBe("tha"); expect(cycleDemoLetter("tha", 2)).toBe("ths"); expect(cycleDemoLetter("ths", 2)).toBe("the"); });
  it("uses the word at the caret and preserves the rest of the text", () => { expect(insertPrediction("hello th world", 8, 8).text).toBe("hello the world"); });
  it("replaces selected text", () => { expect(insertPrediction("thwrong", 2, 7).text).toBe("the"); });
});
