import {getLinesFromFile} from "../../utils/getLinesFromFile";
import {pathToFileURL} from "node:url";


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
    for (let i = 0; i < forestMap.width; i++) {
        for (let j = 0; j < forestMap.width; j++) {
            if (forestMap.map[i][j] === '#') {
                coordinates.push({
                    x: i,
                    y: j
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
        if (corner.x > forestMap.width || corner.x < 0 || corner.y > forestMap.height || corner.y < 0) {
            return false;
        }
    }

    return true;
};

const isSquare = (forestMap: ForestMap, corners: Coordinate[]) => {
    for (const corner of corners) {
        if (forestMap.map[corner.x][corner.y] !== '#') {
            return false;
        }
    }

    return true;
}

export const calculateSquares = (forestMap: ForestMap, isRotationEnabled: boolean): number => {
    const treesCoordinates = getTreesCoordinates(forestMap);
    let squares = 0;
    for (const treeCoordinate of treesCoordinates) {
        const maxSquareSize = Math.min((forestMap.width - treeCoordinate.x) - 1, (forestMap.height - treeCoordinate.y) - 1);
        const maxRotation = forestMap.width - treeCoordinate.x - 1;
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
        x: corners[2].x,
        y: corners[2].y - steps
    });
    rotatedCorners.push({
        x: corners[3].x - steps,
        y: corners[3].y
    });

    return rotatedCorners;
}

const part1 = (forestMap: ForestMap) => {
    return calculateSquares(forestMap, false);
}

// if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
//     const lines = getLinesFromFile('input.txt');
//     const forestMap = parseMap(lines);
//
//     if (forestMap === undefined) {
//         throw new Error('input.txt does not contain a forest map');
//     }
//
//     console.log('Part 1');
//     console.log(part1(forestMap));
// }
