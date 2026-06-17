import { describe, expect, it } from "vitest";
import { pageNumbers } from "@/components/Pagination/pagination";

describe("pageNumbers", () => {
  it("returns all pages when total <= 7", () => {
    expect(pageNumbers(1, 1)).toEqual([1]);
    expect(pageNumbers(1, 3)).toEqual([1, 2, 3]);
    expect(pageNumbers(1, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(pageNumbers(4, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it("adds ellipsis at the end when current is near the start", () => {
    // 8 pages, current at 1 → [1, 2, 3, "...", 8]
    expect(pageNumbers(1, 8)).toEqual([1, 2, "...", 8]);
    expect(pageNumbers(2, 8)).toEqual([1, 2, 3, "...", 8]);
    expect(pageNumbers(3, 8)).toEqual([1, 2, 3, 4, "...", 8]);
  });

  it("adds ellipsis at both ends when current is in the middle", () => {
    expect(pageNumbers(5, 10)).toEqual([1, "...", 4, 5, 6, "...", 10]);
    expect(pageNumbers(7, 12)).toEqual([1, "...", 6, 7, 8, "...", 12]);
  });

  it("adds ellipsis at the start when current is near the end", () => {
    expect(pageNumbers(7, 8)).toEqual([1, "...", 6, 7, 8]);
    expect(pageNumbers(8, 8)).toEqual([1, "...", 7, 8]);
  });

  it("handles boundary where ellipsis first appears", () => {
    // At exactly 8 pages, current=4 triggers start ellipsis
    expect(pageNumbers(4, 8)).toEqual([1, "...", 3, 4, 5, "...", 8]);
  });

  it("handles large page counts", () => {
    expect(pageNumbers(10, 20)).toEqual([1, "...", 9, 10, 11, "...", 20]);
    expect(pageNumbers(1, 20)).toEqual([1, 2, "...", 20]);
    expect(pageNumbers(20, 20)).toEqual([1, "...", 19, 20]);
  });
});
