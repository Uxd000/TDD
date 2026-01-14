const cc = require('../src/caesarCipher');

describe("cc", () => {

    test("shifts lowercase letters correctly", () => {
        expect(cc("abc", 2)).toBe("cde");
        expect(cc("xyz", 3)).toBe("abc");
    });

    test("shifts uppercase letters correctly", () => {
        expect(cc("ABC", 2)).toBe("CDE");
        expect(cc("XYZ", 3)).toBe("ABC");
    });

    test("handles mixed case letters", () => {
        expect(cc("AbC", 2)).toBe("CdE");
        expect(cc("xYz", 3)).toBe("aBc");
    });

    test("wraps around the alphabet", () => {
        expect(cc("z", 1)).toBe("a");
        expect(cc("Z", 1)).toBe("A");
    });

    test("leaves non-alphabetic characters unchanged", () => {
        expect(cc("Hello, World!", 5)).toBe("Mjqqt, Btwqi!");
        expect(cc("1234!@#$", 10)).toBe("1234!@#$");
    });

    test("handles negative shifts", () => {
        expect(cc("cde", -2)).toBe("abc");
        expect(cc("abc", -3)).toBe("xyz");
    });

    test("handles large shift values", () => {
        expect(cc("abc", 29)).toBe("def"); // 29 % 26 = 3
        expect(cc("xyz", 52)).toBe("xyz"); // 52 % 26 = 0
    });

    test("handles zero shift", () => {
        expect(cc("Hello, World!", 0)).toBe("Hello, World!");
    });

    test("return empty string when input is empty", () => {
        expect(cc("", 5)).toBe("");
    });

    test("handles full rotation", () => { 
        expect(cc("abc", 26)).toBe("abc");
        expect(cc("XYZ", 26)).toBe("XYZ");
    });

});