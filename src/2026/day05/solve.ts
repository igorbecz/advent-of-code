import v8 from "node:v8";

const permutations = (arr: string[], len: number): string[][] => {
    if (len === 0) {
        return [[]];
    }

    const result: string[][] = [];
    for (const x of arr) {
        for (const p of permutations(arr, len - 1,)) {
            result.push([...x, ...p]);
        }
    }

    return result;
};

export const calculate = (ops: string[]): number => {
    let result = '0';
    let isDecimal = true;
    for (const op of ops) {
        const rawOp = op.replaceAll('[', '').replaceAll(']', '').trim();
        if (rawOp.includes('bksp')) {
            if (result !== '0' && result.length > 1) {
                result = result.slice(0, -1);
            } else if (result.length === 1) {
                result = '0';
            }
        } else if (rawOp.includes('oct')) {
            const octal = parseInt(result, 10).toString(8);
            if (octal.length <= 4) {
                result = octal;
                isDecimal = false;
            }
        } else if (rawOp.includes('->')) {
            const first = rawOp.split('->')[0];
            const second = rawOp.split('->')[1];
            result = result.replaceAll(first, second);
        } else if (rawOp.includes('/')) {
            const div = parseInt(rawOp.replaceAll('/', ''), 10);
            // result = (parseInt(result, 10) / div).toString(10);
            result = Math.floor(parseInt(result, 10) / div).toString();
        } else if (rawOp.includes('*')) {
            const mult = parseInt(rawOp.replaceAll('*', ''), 10);
            const newResult = (parseInt(result, 10) * mult).toString(10);

            if (newResult.length <= 4) {
                result = newResult;
            }
        } else if (rawOp.length === 0) {
            return 0;
        } else {
            if (result === '0') {
                result = rawOp;
            } else {
                const newResult = result.concat(rawOp);
                if (newResult.length <= 4) {
                    result = newResult;
                }
            }
        }
    }

    if (result.length > 4) {
        return 0;
    } else if (isDecimal) {
        return parseInt(result, 10);
    } else {
        return parseInt(result, 10);
    }
}

interface Node {
    keysPressed: string[],
    depth: number
}

// const availableButtons = ['[9]', '[*9]', '[/2]', '[1->9]', '[oct]', '[bksp]'];
const availableButtons = ['[6]', '[*8]', '[9]', '[oct]', '[bksp]', '[*9]', '[/3]', '[0->5]', '[1->9]'];

const bfsDynamic = (start: Node, maxDepth: number) => {
    const queue: Node[] = [start];
    const uniqueResults: number[] = [];
    let max = 0;
    let maxButtons: string[] = [];

    while (queue.length > 0) {
        const current = queue.shift();
        if (!current) {
            throw Error('Current node is empty! Possible error detected');
        }
        const currentResult = calculate(current.keysPressed);
        if (currentResult > max) {
            max = currentResult;
            maxButtons = current.keysPressed;
        }
        if (!uniqueResults.includes(currentResult)) {
            uniqueResults.push(currentResult);

            if (current.depth < maxDepth) {
                queue.push(...getChildren(current, availableButtons));
            }
        }
    }


    return uniqueResults.reduce((a, b) => a + b, 0);
};

const getChildren = (node: Node, availableButtons: string[]) => {
    let children: Node[] = [];
    for (const button of availableButtons) {
        const child: Node = {
            keysPressed: node.keysPressed.concat(button),
            depth: node.depth + 1
        }
        children.push(child);
    }

    return children;
}

const getButtonFromRaw = (rawButtonsPresses: string) => {
    return rawButtonsPresses.split(' ');
};


if (!process.env.JEST_WORKER_ID) {
    // example input
    const input = '[9] [*9] [/2] [1->9] [oct] [bksp]';
    // real input
    // const input = '[6] [*8] [9] [oct] [bksp] [*9] [/3] [0->5] [1->9]';
    const ops = input.split(' ');
    console.log('Part 1');
    const buttonsPermutation = [...permutations(ops, 1), ...permutations(ops, 2), ...permutations(ops, 3)].map((el) => el.join('').replaceAll(']', '] ').trim());
    const uniqueButtonsPermutation = Array.from(new Set(buttonsPermutation));
    const results = uniqueButtonsPermutation.map((perm) => {
        return {
            buttons: perm,
            result: calculate(perm.split(' '))
        }
    });
    const uniqueResults = Array.from(new Set(results.map((result) => result.result))).sort((a, b) => a - b);
    const sum = uniqueResults.reduce((a, b) => a + b, 0);
    console.log(sum);

    console.log('Part 1 - bfs');
    const bfsResult = bfsDynamic({keysPressed: [], depth: 0}, 1000);
    console.log(bfsResult);

}
