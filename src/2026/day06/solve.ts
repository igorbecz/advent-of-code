import {getLinesFromFile} from "../../utils/getLinesFromFile";

interface Node {
    value: number;
    neighbours: number[];
}

const buildGraph = (lines: string[]) => {
    if (lines === undefined) {
        throw new Error('input.txt does not contain barcodes');
    }

    const graph: Map<number, Node> = new Map();
    for (const line of lines) {
        const nodeValue = parseInt(line.split('-')[0], 10);
        const nodeNeighbours: number[] = line.split('-')[1].split(',').map((str) => parseInt(str, 10));

        const foundNode = graph.get(nodeValue);
        if (!foundNode) {
            graph.set(nodeValue, {
                value: nodeValue,
                neighbours: nodeNeighbours
            })
        }
        for (const neighbour of nodeNeighbours) {
            if (foundNode && !foundNode.neighbours.includes(neighbour)) {
                foundNode.neighbours.push(neighbour);
            }

            const neighbourNode = graph.get(neighbour);
            if (neighbourNode && !neighbourNode.neighbours.includes(nodeValue)) {
                neighbourNode.neighbours.push(nodeValue);
            } else {
                graph.set(neighbour, {
                    value: neighbour,
                    neighbours: [nodeValue]
                })
            }
        }
    }

    return graph;
};

const bfs = (graph: Map<number, Node>, start: number): number => {
    const visited: number[] = [start];
    const queue: [value: number, distance: number][] = [[start, 0]];
    let distancesSum = 0;

    while (queue.length > 0) {
        const [value, distance ] = queue.shift() ?? [0, 0];
        const node = graph.get(value);
        if (!node) {
            throw Error('Given node does not exist!');
        }
        distancesSum += distance;
        for (const n of node.neighbours) {
            if (!visited.includes(n) && queue.filter(([val]) => val === n).length === 0) {
                queue.push([n, distance + 1]);
                visited.push(n);
            }
        }
    }

    return distancesSum;
};

function createGrid(rows: number, cols: number, defaultValue = 0) {
    return Array.from({ length: rows }, () => Array(cols).fill(defaultValue));
}

const getNeighboursWithGivenEdges = (graph: Map<number, Node>, node: number, edges: number): number[] => {
    const neighbours = graph.get(node)?.neighbours;
    if (!neighbours) {
        return [];
    }
    let results: number[] = [];
    for (const n of neighbours) {
        const node = graph.get(n);
        if (node && node.neighbours.length === edges) {
            results.push(node.value);
        }
    }

    return results;
};

const fillGrid = (graph: Map<number, Node>, grid: number[][]) => {
    const sortedGraphArray = Array.from(graph).sort((a, b) => a[1].neighbours.length - b[1].neighbours.length);
    const firstCorner = sortedGraphArray[0];
    grid[0][0] = firstCorner[0];
    const twoNeighbours = firstCorner[1].neighbours.map((n) => graph.get(n));
    // fill x row
    let prevNode = firstCorner[1];
    let currentNode = twoNeighbours[0];

};


if (!process.env.JEST_WORKER_ID) {
    const lines = getLinesFromFile('sample.txt');
    const graph = buildGraph(lines);
    const vertices = Array.from(graph.keys());


    // part 1
    // let smallestSum = Number.MAX_SAFE_INTEGER;
    // let smallestValue = 0;
    // for (const v of vertices) {
    //     const distanceToAll = bfs(graph, v);
    //     if (distanceToAll < smallestSum) {
    //         smallestSum = distanceToAll;
    //         smallestValue = v;
    //     }
    // }
    // console.log(`Center node: ${smallestValue}`);

    // Part 2
    const grid = createGrid(10000, 10000, 0); // grid[y][x]!!!!! not [x][y]
    fillGrid(graph, grid);

    // TODO PART 2 - pojebane to jakieś jest

}
