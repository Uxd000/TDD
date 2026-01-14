const calc = require("../src/calculator");

describe("calc", () => {

    test("Adding two numbers", () => {
        expect(calc.add(2, 3)).toBe(5);
    });

    test("Subtracting two numbers", () => {
        expect(calc.subtract(5, 3)).toBe(2);
    });

    test("Multiplying two numbers", () => {
        expect(calc.multiply(4, 3)).toBe(12);
    });

    test("Dividing two numbers", () => {
        expect(calc.divide(10, 2)).toBe(5);
    });

});