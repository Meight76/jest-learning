export function capitalize(string) {
    const wordArr = string.split(" ");
    const capitilizeWordsArr = wordArr.map(word => {
        const firstLetterCapitalize = word.charAt(0).toUpperCase();
        return firstLetterCapitalize + word.slice(1);
    });
    return capitilizeWordsArr.join(" ");
}

export function reverseString(string) {
    const reversedLettersArr = [];
    for (let i = string.length - 1; i >= 0; i--) {
        reversedLettersArr.push(string.charAt(i));
    }
    return reversedLettersArr.join("");
}

export const calculator = {
    add (a, b) {
        return a + b;
    },
    subtract (a, b) {
        return a - b;
    },
    divide (a, b) {
        return a / b;
    },
    multiply (a, b) {
        return a * b;
    }
}

export class caesarCipher {
    static #alphabet = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];
    static cipher(string, shiftNum) {
        const shift = shiftNum % 26;
        const lettersArr = string.split("");
        const shiftLetters = lettersArr.map(char => {
            if (!this.#isAlpha(char)) return char;
            let isUpperCase;
            if (char.toUpperCase() === char) isUpperCase = true;

            const alphabetIndex = this.#alphabet.findIndex(letter => letter === char.toLowerCase());
            if (isUpperCase) {
                return this.#alphabet[alphabetIndex + shift].toUpperCase();
            }
            return this.#alphabet[alphabetIndex + shift];
        });
        return shiftLetters.join("");
    }

    static #isAlpha(char) {
        return /^[A-Z]$/i.test(char);
    }
}

export function analyzeArray(arr) {
    const average = Math.round(arr.reduce((prev, curr) => {
        return prev + curr;
    }, 0) / arr.length);

    const min = arr.reduce((prev, curr) => {
        if (curr < prev) return curr;
        return prev
    }, arr[0]);

    const max = arr.reduce((prev, curr) => {
        if (curr > prev) return curr;
        return prev
    }, arr[0]);

    const length = arr.length;

    return {average, min, max, length};
}
