import {calculate} from "./solve";

describe('day 5', () => {
    test('[9]', () => {
        expect(calculate(['[9]'])).toEqual(9);
    });

    test('', () => {
        expect(calculate(['[9]'])).toEqual(9);
    });

    test('[9][oct][bksp]', () => {
        expect(calculate(['[9]','[oct]','[bksp]'])).toEqual(1);
    });

    test('[9][/2][/2]', () => {
        expect(calculate(['[9]','[/2]','[/2]'])).toEqual(2);
    });

    test('[9][/2]', () => {
        expect(calculate(['[9]','[/2]'])).toEqual(4);
    });

    test('[9][oct][/2]', () => {
        expect(calculate(['[9]','[oct]','[/2]'])).toEqual(5);
    });

    test('[9][*9][bksp]', () => {
        expect(calculate(['[9]','[*9]','[bksp]'])).toEqual(8);
    });

    test('[9][oct]', () => {
        expect(calculate(['[9]', '[oct]'])).toEqual(11);
    });

    test('[9][oct][oct]', () => {
        expect(calculate(['[9]', '[oct]', '[oct]'])).toEqual(13);
    });

    test('[9][/2][*9]', () => {
        expect(calculate(['[9]', '[/2]', '[*9]'])).toEqual(36);
    });

    test('[9][*9][/2]', () => {
        expect(calculate(['[9]', '[*9]', '[/2]'])).toEqual(40);
    });

    test('[9][9][/2]', () => {
        expect(calculate(['[9]', '[9]', '[/2]'])).toEqual(49);
    });

    test('[9][*9]', () => {
        expect(calculate(['[9]', '[*9]'])).toEqual(81);
    });

    test('[9][*9][1->9]', () => {
        expect(calculate(['[9]', '[*9]', '[1->9]'])).toEqual(89);
    });

    test('[9][9]', () => {
        expect(calculate(['[9]', '[9]'])).toEqual(99);
    });

    test('[9][oct][9]', () => {
        expect(calculate(['[9]', '[oct]', '[9]'])).toEqual(119);
    });

    test('[9][*9][oct]', () => {
        expect(calculate(['[9]', '[*9]', '[oct]'])).toEqual(121);
    });

    test('[9][9][oct]', () => {
        expect(calculate(['[9]', '[9]', '[oct]'])).toEqual(143);
    });

    test('[9][*9][*9]', () => {
        expect(calculate(['[9]', '[*9]', '[*9]'])).toEqual(729);
    });

    test('[9][*9][9]', () => {
        expect(calculate(['[9]', '[*9]', '[9]'])).toEqual(819);
    });

    test('[9][9][*9]', () => {
        expect(calculate(['[9]', '[9]', '[*9]'])).toEqual(891);
    });

    test('[9][9][9]', () => {
        expect(calculate(['[9]', '[9]', '[9]'])).toEqual(999);
    });

    test( '[9] [bksp]', () => {
        expect(calculate(['[9]', '[bksp]'])).toEqual(0);
    });

    test('[9] [9] [9] [9]]', () => {
        expect(calculate(['[9]', '[9]', '[9]', '[9]'])).toEqual(9999);
    });

    test('[9] [9] [9] [9] [9]', () => {
        expect(calculate(['[9]', '[9]', '[9]', '[9]', '[9]'])).toEqual(9999);
    });

    test('[9] [*9] [*9] [oct]', () => {
        expect(calculate(['[9]', '[*9]', '[*9]', '[oct]'])).toEqual(1331);
    });
})

/*
 Add tests to src/2026/day05/solve.test.ts that exercise the 4-digit vs. 5-digit boundary for every button type:
  2. Octal conversion at the boundary:
      • A number whose octal representation is 4 digits, e.g., ['[9]', '[*9]', '[*9]'] is 729, and 729 in octal is 1331 (4 digits) -> ['[9]', '[*9]', '[*9]', '[oct]'] should give 1331.
      • A number whose octal representation exceeds 4 digits (e.g., ['[9]', '[9]', '[9]', '[*9]', '[oct]'], since 8991 in octal is 21437, 5 digits) -> [oct] should do nothing, leaving 8991.
  3. Multiplication at the boundary (already consistent, good regression check):
      • Exceeding 4 digits leaves the previous value intact (e.g., ['[9]', '[9]', '[9]', '[*9]', '[*9]'] -> 8991).
  4. Digit replacement ([A->B]):
      • Worth checking if a replacement like [1->12] could ever push the display past 4 digits on another input.
* **/