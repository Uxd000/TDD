const capitalize = require("../src/capitalize");

describe("capitalize", () => {
    test("capitalizes the first letter of a lowercase word", () => {
        expect(capitalize("hello")).toBe("Hello");
    });

    test("returns empty string when given empty string", () => {
        expect(capitalize("")).toBe("");
    });

    test("keeps the rest of the string unchanged", () => {
        expect(capitalize("javaScript")).toBe("JavaScript");
    });

});