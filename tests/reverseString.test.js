const reverseString = require("../src/reverseString");

describe("reverseString", () => {

    test("reverses a normal string", () => {
        expect(reverseString("hello")).toBe("olleh");
    });

    test("returns empty string when given empty string", () => {
        expect(reverseString("")).toBe("");
    });

    test("reverses string with spaces", () => {
        expect(reverseString("hello world")).toBe("dlrow olleh");
    });

});