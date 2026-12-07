import {getLinesFromFileFullPath} from "../../utils/getLinesFromFile";
import {calculateSquares, parseMap} from "./solve";

const PATH_TO_SAMPLES = '/Users/igorbecz/Documents/programming/projects/advent-of-code/src/2026/day03/samples';

describe('day3', () => {
   test('sq size 1, map 1', () => {
       const lines = getLinesFromFileFullPath(`${PATH_TO_SAMPLES}/sq_1_1.txt`);
       const map = parseMap(lines);
       expect(calculateSquares(map, false)).toEqual(1);
   });

    test('sq size 1, map 2', () => {
        const lines = getLinesFromFileFullPath(`${PATH_TO_SAMPLES}/sq_1_2.txt`);
        const map = parseMap(lines);
        expect(calculateSquares(map, false)).toEqual(1);
    });

    test('sq size 1, map 3', () => {
        const lines = getLinesFromFileFullPath(`${PATH_TO_SAMPLES}/sq_1_3.txt`);
        const map = parseMap(lines);
        expect(calculateSquares(map, false)).toEqual(1);
    });

    test('sq size 1, map 4', () => {
        const lines = getLinesFromFileFullPath(`${PATH_TO_SAMPLES}/sq_1_4.txt`);
        const map = parseMap(lines);
        expect(calculateSquares(map, false)).toEqual(1);
    });

    test('sq size 2, map 1', () => {
        const lines = getLinesFromFileFullPath(`${PATH_TO_SAMPLES}/sq_2_1.txt`);
        const map = parseMap(lines);
        expect(calculateSquares(map, false)).toEqual(2);
    });

    test('sq size 2, map 2', () => {
        const lines = getLinesFromFileFullPath(`${PATH_TO_SAMPLES}/sq_2_2.txt`);
        const map = parseMap(lines);
        expect(calculateSquares(map, false)).toEqual(2);
    });

    test('sq size 2, map 3', () => {
        const lines = getLinesFromFileFullPath(`${PATH_TO_SAMPLES}/sq_2_3.txt`);
        const map = parseMap(lines);
        expect(calculateSquares(map, false)).toEqual(2);
    });

    test('sq size 2, map 4', () => {
        const lines = getLinesFromFileFullPath(`${PATH_TO_SAMPLES}/sq_2_4.txt`);
        const map = parseMap(lines);
        expect(calculateSquares(map, false)).toEqual(2);
    });

    test('sq size 5, map 1', () => {
        const lines = getLinesFromFileFullPath(`${PATH_TO_SAMPLES}/sq_5_1.txt`);
        const map = parseMap(lines);
        expect(calculateSquares(map, false)).toEqual(5);
    });

    test('sq size 30, map 1', () => {
        const lines = getLinesFromFileFullPath(`${PATH_TO_SAMPLES}/sq_30_1.txt`);
        const map = parseMap(lines);
        expect(calculateSquares(map, false)).toEqual(30);
    });

    test('sq rotated 1, map 1', () => {
        const lines = getLinesFromFileFullPath(`${PATH_TO_SAMPLES}/sq_rot_1_1.txt`);
        const map = parseMap(lines);
        expect(calculateSquares(map, true)).toEqual(1);
    });

    test('sq rotated 1, map 2', () => {
        const lines = getLinesFromFileFullPath(`${PATH_TO_SAMPLES}/sq_rot_1_2.txt`);
        const map = parseMap(lines);
        expect(calculateSquares(map, true)).toEqual(1);
    });

    test('sq rotated 1, map 3', () => {
        const lines = getLinesFromFileFullPath(`${PATH_TO_SAMPLES}/sq_rot_1_3.txt`);
        const map = parseMap(lines);
        expect(calculateSquares(map, true)).toEqual(1);
    });

    test('sq rotated 1, map 4', () => {
        const lines = getLinesFromFileFullPath(`${PATH_TO_SAMPLES}/sq_rot_1_4.txt`);
        const map = parseMap(lines);
        expect(calculateSquares(map, true)).toEqual(1);
    });

    test('sq rotated 5, map 1', () => {
        const lines = getLinesFromFileFullPath(`${PATH_TO_SAMPLES}/sq_rot_5_1.txt`);
        const map = parseMap(lines);
        expect(calculateSquares(map, true)).toEqual(5);
    });

    test('sq rotated 6, map 1', () => {
        const lines = getLinesFromFileFullPath(`${PATH_TO_SAMPLES}/sq_rot_6_1.txt`);
        const map = parseMap(lines);
        expect(calculateSquares(map, true)).toEqual(6);
    });

    test('sq rotated 6, map 1', () => {
        const lines = getLinesFromFileFullPath(`${PATH_TO_SAMPLES}/sq_rot_6_2.txt`);
        const map = parseMap(lines);
        expect(calculateSquares(map, true)).toEqual(6);
    });

    test('sq rotated 196, map 1', () => {
        const lines = getLinesFromFileFullPath(`${PATH_TO_SAMPLES}/sq_rot_196_1.txt`);
        const map = parseMap(lines);
        expect(calculateSquares(map, true)).toEqual(196);
    });
});