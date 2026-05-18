import expect from "expect";
import { capitalize, reverseString, calculator, caesarCipher, analyzeArray } from "./code.js";


test("capitalize", () => {
    const firstTest = "banana";
    const secondTest = "apple";
    const thirdthTest = "the odin project";

    expect(capitalize(firstTest)).toBe("Banana");
    expect(capitalize(secondTest)).toBe("Apple");
    expect(capitalize(thirdthTest)).toBe("The Odin Project");
});

test("reverseString", () => {
    const firstTest = "banana";
    const secondTest = "pokemon";
    const thirdthTest = "natan";
    const fourthTest = "the odin project";

    expect(reverseString(firstTest)).toBe("ananab");
    expect(reverseString(secondTest)).toBe("nomekop");
    expect(reverseString(thirdthTest)).toBe("natan");
    expect(reverseString(fourthTest)).toBe("tcejorp nido eht");
});

test("calculator", () => {
    expect(calculator.add(1, 2)).toBe(3);
    expect(calculator.subtract(1, 2)).toBe(-1);
    expect(calculator.divide(2, 1)).toBe(2);
    expect(calculator.multiply(1, 2)).toBe(2);
});

test("caesarCipher", () => {
    const firstTest = "Hello, World!";
    const secondTest = "HeLLo";

    expect(caesarCipher.cipher(firstTest, 3)).toBe("Khoor, Zruog!");
    expect(caesarCipher.cipher(secondTest, 3)).toBe("KhOOr");
});

test("analyzeArray", () => {
    const firstTest = [5, 5, 5, 5, 5];
    const secondTest = [1, 2, 3, 4, 5, 6];
    const thirdthTest = [10, 15, 17, 20];

    expect(analyzeArray(firstTest)).toEqual({average: 5, min: 5, max: 5, length: 5});
    expect(analyzeArray(secondTest)).toEqual({average: 4, min: 1, max: 6, length: 6});
    expect(analyzeArray(thirdthTest)).toEqual({average: 16, min: 10, max: 20, length: 4});
});
