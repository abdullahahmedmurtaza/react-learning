import { it, expect, describe } from "vitest";
import { convertCurrency } from "./convertCurrency";

describe("convertCurrency Tests", () => {
  it("formats 1999 cents as $19.99", () => {
    expect(convertCurrency(1999)).toBe("$19.99");
    expect(convertCurrency(100)).toBe("$1.00");
  });

  it("gives two decimal places", () => {
    expect(convertCurrency(1090)).toBe("$10.90");
  });
  it("formats zero", ()=>{
    expect(convertCurrency(0)).toBe("$0.00");
  });
  it("formats negative numbers", ()=>{
    expect(convertCurrency(-999)).toBe("-$9.99");
    expect(convertCurrency(-100)).toBe("-$1.00");
  });
});
