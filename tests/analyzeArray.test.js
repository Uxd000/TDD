const aa = require('../src/analyzeArray');

describe('aa', () => {

    test("returns the correct length of the array", () => {
        expect(aa([1, 2, 3, 4, 5]).length).toBe(5);
    });
    
    test("returns the correct average of the array", () => {
        expect(aa([1, 2, 3, 4, 5]).average).toBe(3);
    });
    
    test("returns the correct minimum value of the array", () => {
        expect(aa([1, 2, 3, 4, 5]).min).toBe(1);
    });
    
    test("returns the correct maximum value of the array", () => {
        expect(aa([1, 2, 3, 4, 5]).max).toBe(5);
    });
});