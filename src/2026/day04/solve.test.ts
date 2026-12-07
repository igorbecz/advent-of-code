import {getMinBarcodeSequence} from "./solve";

describe('getMinBarcodeSequence test', () => {
    test('rgbrgbrgbr', () => {
        expect(getMinBarcodeSequence('rgbrgbrgbr')).toEqual(3);
    });

    test('?rv', () => {
        expect(getMinBarcodeSequence('?rv')).toEqual(2);
    });

    test('o??v???y', () => {
        expect(getMinBarcodeSequence('o??v???y')).toEqual(5);
    });

    test('??bg?v??', () => {
        expect(getMinBarcodeSequence('??bg?v??')).toEqual(4);
    });

    test('??b?????', () => {
        expect(getMinBarcodeSequence('??b?????')).toEqual(1);
    });

    test('???', () => {
        expect(getMinBarcodeSequence('???')).toEqual(1);
    });

    test('g???b?g', () => {
        expect(getMinBarcodeSequence('g???b?g')).toEqual(3);
    })
});