import {getLinesFromFile} from "../../utils/getLinesFromFile";

// const filename = 'sample.txt';
const filename = 'input.txt';

const lines = getLinesFromFile(filename);

interface Item {
  id: number,
  count: number
}

const getItemById = (items: Item[], id: number): (Item | undefined) => {
    return items.find((item) => item.id === id)
};

const addItem = (items: Item[], id: number) => {
    items.push({
        id: id,
        count: 1
    });

    return items;
};

const incrementItem = (items: Item[], id: number): Item[] => {
    const item = getItemById(items, id);
    if (!item) {
        throw Error('Item not found!');
    }
    item.count = item.count + 1;

    return items;
};

const createItemList = (lines: string[]) => {
    let items: Item[] = [];
    for (const line of lines) {
        const id = parseInt(line);
        const item = getItemById(items, id);
        if (item) {
            items = incrementItem(items, id);
        } else {
            items = addItem(items, id);
        }
    }

    return items;
};


const part1 = (lines: string[]) => {
    const items = createItemList(lines);

    const sorted = items.sort((first, second) => second.count - first.count)

    const topThree = sorted.slice(0, 3);
    const result = topThree.reduce(
        (accumulator, currentItem) => accumulator * currentItem.id,
        1,
    );

    return result;
};

const part2 = (lines: string[]) => {
    const items = createItemList(lines);

    const sorted = items.sort((first, second) => first.count - second.count)

    const topThree = sorted.slice(0, 3);
    const result = topThree.reduce(
        (accumulator, currentItem) => accumulator * currentItem.id,
        1,
    );

    return result;
};

// console.log('Part 1');
// console.log(part1(lines));

console.log('Part 2');
console.log(part2(lines));