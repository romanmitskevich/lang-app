import { shuffleArray } from "./shuffle-array";

describe("shuffleArray", () => {
    test("Shuffled array", () => {
        expect(shuffleArray(["A", "B", "C", "D"])).toContain(...["D", "C", "A", "B"]);
    })

    test("Undefined array", () => {
        expect(shuffleArray(undefined)).toEqual([]);
    })

    test("Null array", () => {
        expect(shuffleArray(null)).toEqual([]);
    })
})