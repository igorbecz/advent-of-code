import {getLinesFromFile} from "../../utils/getLinesFromFile";


export const parseMap = (lines: string[]): ForestMap => {
    const map: string[][] = [];
    for (const line of lines){
        map.push(line.split(''));
    }

    return {
        map: map,
        width: map[0].length,
        height: map.length
    };
};

interface ForestMap {
    map: string[][],
    width: number,
    height: number
}

interface Coordinate {
    x: number,
    y: number
}

export const getTreesCoordinates = (forestMap: ForestMap): Coordinate[] => {
    const coordinates: Coordinate[] = [];
    for (let y = 0; y < forestMap.width; y++) {
        for (let x = 0; x < forestMap.width; x++) {
            if (forestMap.map[y][x] === '#') {
                coordinates.push({
                    x: x,
                    y: y
                })
            }
        }
    }

    return coordinates;
};

export const getSqCorners = (treeCoordinate: Coordinate, sqSize: number) => {
    const corners: Coordinate[] = [];
    corners.push(treeCoordinate);
    corners.push({
        x: treeCoordinate.x + sqSize,
        y: treeCoordinate.y
    });
    corners.push({
        x: treeCoordinate.x,
        y: treeCoordinate.y + sqSize
    });
    corners.push({
        x: treeCoordinate.x + sqSize,
        y: treeCoordinate.y + sqSize
    });

    return corners;
}

// export const isSqPossible = (treeCoordinate: Coordinate, forestMap: ForestMap, sqSize: number): boolean => {
//     return treeCoordinate.x + sqSize < forestMap.width &&
//         treeCoordinate.y + sqSize < forestMap.height;
// }

const isSqPossible = (forestMap: ForestMap, corners: Coordinate[]) => {
    for (const corner of corners) {
        if (corner.x >= forestMap.width || corner.x < 0 || corner.y >= forestMap.height || corner.y < 0) {
            return false;
        }
    }

    return true;
};

const isSquare = (forestMap: ForestMap, corners: Coordinate[]) => {
    for (const corner of corners) {
        try {
            if (forestMap.map[corner.y][corner.x] !== '#') {
                return false;
            }
        } catch (error) {
            console.log(error);
        }
    }

    return true;
}

export const calculateSquares = (forestMap: ForestMap, isRotationEnabled: boolean): number => {
    const treesCoordinates = getTreesCoordinates(forestMap);
    let squares = 0;
    for (const treeCoordinate of treesCoordinates) {
        const maxSquareSize = Math.min((forestMap.width - treeCoordinate.x) - 1, (forestMap.height - treeCoordinate.y) - 1);
        const maxRotation = forestMap.width - 1;
        for (let sqSize = 1; sqSize <= maxSquareSize; sqSize++) {
            if (isRotationEnabled) {
                for (let rotation = 0; rotation < maxRotation; rotation++) {
                    const corners = getSqCorners(treeCoordinate, sqSize);
                    const rotatedCorners = rotateCorners(corners, rotation);
                    if (isSqPossible(forestMap, rotatedCorners)) {
                        if (isSquare(forestMap, rotatedCorners)) {
                            squares++;
                        }
                    }
                }
            } else {
                const corners = getSqCorners(treeCoordinate, sqSize);
                if (isSqPossible(forestMap, corners)) {
                    if (isSquare(forestMap, corners)) {
                        squares++;
                    }
                }
            }

        }
    }

    return squares;
}

export const rotateCorners = (corners: Coordinate[], steps: number): Coordinate[] => {
    const rotatedCorners: Coordinate[] = [];
    rotatedCorners.push(corners[0]);
    rotatedCorners.push({
        x: corners[1].x,
        y: corners[1].y + steps
    });
    rotatedCorners.push({
        x: corners[2].x - steps,
        y: corners[2].y
    });
    rotatedCorners.push({
        x: corners[3].x - steps,
        y: corners[3].y + steps
    });

    return rotatedCorners;
}

const part1 = (forestMap: ForestMap) => {
    return calculateSquares(forestMap, false);
}

const part2 = (forestMap: ForestMap) => {
    return calculateSquares(forestMap, true);
}

if (!process.env.JEST_WORKER_ID) {
    const lines = getLinesFromFile('input.txt');
    const forestMap = parseMap(lines);

    if (forestMap === undefined) {
        throw new Error('input.txt does not contain a forest map');
    }

    console.log('Part 1');
    console.log(part1(forestMap));

    console.log('Part 2');
    console.log(part2(forestMap));
}
