import {calculateDistance, getDistanceBetweenColors, rearrangeProgram} from "./solve";

describe('day 2', () => {
    test('roygbvroygbvroygb', () => {
        expect(calculateDistance('roygbvroygbvroygb')).toEqual(16+6);
    });

    test('roygbv', () => {
        expect(calculateDistance('roygbv')).toEqual(11);
    });

    test('vbgyor', () => {
        expect(calculateDistance('vbgyor')).toEqual(30);
    });

    test('vvvvvv', () => {
        expect(calculateDistance('vvvvvv')).toEqual(35);

    });
});

describe('getDistanceBetweenColors', () => {
    test('getDistanceBetweenColors(r, o)', () => {
        expect(getDistanceBetweenColors('r', 'o')).toEqual(1);
    });

    test('getDistanceBetweenColors(o, y)', () => {
        expect(getDistanceBetweenColors('o', 'y')).toEqual(1);
    });

    test('getDistanceBetweenColors(r, r)', () => {
        expect(getDistanceBetweenColors('r', 'r')).toEqual(6);
    });
});

describe('rearrangeProgram', () => {
    test('rybryb', () => {
        expect(rearrangeProgram('rybryb')).toEqual('rrbbyy');
    });

    test('vrvbvg', () => {
        expect(rearrangeProgram('vrvbvg')).toEqual('rvvvbg');
    });

    test('groovyyoyo', () => {
        expect(calculateDistance(rearrangeProgram('groovyyoyo'))).toEqual(55);
    });

    test('roygbvroygbvroygbv', () => {
        expect(calculateDistance(rearrangeProgram('roygbvroygbvroygbv'))).toEqual(103);
    });
});