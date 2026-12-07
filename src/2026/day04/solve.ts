import {getLinesFromFile} from "../../utils/getLinesFromFile";

const COLORS = [['r'], ['o'], ['y'], ['g'], ['b'], ['v']];

const permutationCache = new Map<number, string[][]>;

const permutations = (len: number): string[][] => {
    if (len === 0) {
        return [[]];
    }
    const cached = permutationCache.get(len);
    if (cached) {
        return cached;
    }

    const result: string[][] = [];
    for (const x of COLORS) {
        for (const p of permutations(len - 1)) {
            result.push([...x, ...p]);
        }
    }

    permutationCache.set(len, result);
    console.log(`cache set len: ${len}`);
    return result;
};

const fillToLength = (subStr: string, length: number): string => {
    return `${subStr.repeat(Math.ceil(length / subStr.length))}`.slice(0, length);
};

const compareBarcodes = (barcode: string, generated: string): boolean => {
    for (let i = 0; i < barcode.length; i++) {
        if (barcode[i] !== '?' && barcode[i] !== generated[i]) {
            return false;
        }
    }

    return true;
};

const bruteforceBarcode = (barcode: string): number => {
    for (let i = 1; i <= barcode.length; i++) {
        const permutationsStrings = permutations(i).map((arr) => arr.join(''));
        for (const permString of permutationsStrings) {
            if (compareBarcodes(barcode, fillToLength(permString, barcode.length))) {
                return permString.length;
            }
        }
    }

    return 0;
};

const getBarcodeSequenceOptimized = (barcode: string): number => {
    let sequence = '';
    for (let i = 0; i < barcode.length; i++) {
        sequence = sequence.concat(barcode[i]);
        let possibleSequence: string = sequence;
        for (let j = 0; j < barcode.length; j++) {
            if (possibleSequence[j % possibleSequence.length] === '?' && barcode[j] !== '?') {
                possibleSequence = possibleSequence.slice(0, j % possibleSequence.length).concat(barcode[j]).concat(possibleSequence.slice((j % possibleSequence.length) + 1));
            }
        }
        if (compareBarcodes(barcode, fillToLength(possibleSequence, barcode.length))) {
            return possibleSequence.length;
        }
    }

    return 0;
};

export const getMinBarcodeSequence = (barcode: string): number => {
    // return bruteforceBarcode(barcode);
    return getBarcodeSequenceOptimized(barcode);
};




if (!process.env.JEST_WORKER_ID) {
    const lines = getLinesFromFile('input.txt');

    if (lines === undefined) {
        throw new Error('input.txt does not contain barcodes');
    }

    let sumOfInstructions = 0;
    for (const line of lines) {
        sumOfInstructions += getMinBarcodeSequence(line);
    }
    console.log('Part 1');
    console.log(sumOfInstructions);

    console.log('Part 2');
    console.log(getMinBarcodeSequence(lines.join('')));
}