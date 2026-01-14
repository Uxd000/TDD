function cc(str, shift) {
    const aCode = 'a'.charCodeAt(0);
    const ACode = 'A'.charCodeAt(0);
    const alphabetSize = 26;

    // Normalize the shift to be within the range of 0-25
    shift = shift % alphabetSize;
    if (shift < 0) {
        shift += alphabetSize;
    }

    let result = '';

    for (let char of str) {
        const charCode = char.charCodeAt(0);

        if (char >= 'a' && char <= 'z') {
            // Lowercase letter
            const newCharCode = ((charCode - aCode + shift) % alphabetSize) + aCode;
            result += String.fromCharCode(newCharCode);
        } else if (char >= 'A' && char <= 'Z') {
            // Uppercase letter
            const newCharCode = ((charCode - ACode + shift) % alphabetSize) + ACode;
            result += String.fromCharCode(newCharCode);
        } else {
            // Non-alphabetic character, leave unchanged
            result += char;
        }
    }

    return result;
}

module.exports = cc;