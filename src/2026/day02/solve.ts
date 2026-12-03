
//red (r), orange (o), yellow (y), green (g), blue (b), and violet (v)
import {getLinesFromFile} from "../../utils/getLinesFromFile";
import {pathToFileURL} from "node:url";

const WAYPOINTS_MAP = {
    'r': 'o',
    'o': 'y',
    'y': 'g',
    'g': 'b',
    'b': 'v',
    'v': 'r'
};

type WaypointKey = keyof typeof WAYPOINTS_MAP;

const isWaypointKey = (value: string): value is WaypointKey =>
    Object.hasOwn(WAYPOINTS_MAP, value);

export const getDistanceBetweenColors = (begin: WaypointKey, end: WaypointKey) => {
    let distance = 0;
    let current: WaypointKey = begin;
    if (begin === end) {
        return 6;
    }
    while (current != end) {
        current = WAYPOINTS_MAP[current] as WaypointKey;
        distance = distance + 1;
    }

    return distance;
}

const getWaypointsList = (program: string): WaypointKey[] => {
    return [...program].map((value) => {
        if (!isWaypointKey(value)) {
            throw new Error(`Unknown waypoint: ${value}`);
        }
        return value;
    });
}

export const calculateDistance = (program: string): number => {
    const robotPath = getWaypointsList(program);
    let currentPos: WaypointKey = 'r';
    let distance = 0;
    for (let i = 0; i < robotPath.length; i++) {
        const nextPos = robotPath[i];
        const calculatedDistance = getDistanceBetweenColors(currentPos, nextPos);
        distance = distance + calculatedDistance;
        currentPos = nextPos;
    }

    return distance;
};

const getUniqueWaypoints = (waypoints: WaypointKey[]): WaypointKey[] => {
    return [...new Set(waypoints)]
}

const getWorstNextWaypoint = (current: WaypointKey, available: WaypointKey[]) => {
    let distance = 0;
    let worst: WaypointKey = available[0];
    for (const waypoint of available) {
        const currentDistance = getDistanceBetweenColors(current, waypoint);
        if (currentDistance > distance) {
            distance = currentDistance;
            worst = waypoint;
        }
    }

    return worst;
}

const removeWaypoint = (waypoints: WaypointKey[], waypoint: WaypointKey): WaypointKey[] => {
    const index = waypoints.indexOf(waypoint);

    if (index !== -1) {
        waypoints.splice(index, 1);
    }

    return waypoints;
};

export const rearrangeProgram = (program: string): string => {
    let currentPos: WaypointKey = 'r';
    let leftWaypoints = getWaypointsList(program);
    let result: WaypointKey[] = [];

    while (leftWaypoints.length > 0) {
        const unique = getUniqueWaypoints(leftWaypoints);
        const worst = getWorstNextWaypoint(currentPos, unique);
        currentPos = worst;
        result.push(worst);
        leftWaypoints = removeWaypoint(leftWaypoints, worst);
    }

    return result.join('');
};

export const part1 = (line: string) => {
    return calculateDistance(line);
}

export const part2 = (line: string) => {
    return calculateDistance(rearrangeProgram(line));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const lines = getLinesFromFile('input.txt');
    const program = lines[0];

    if (program === undefined) {
        throw new Error('input.txt does not contain a program');
    }

    console.log('Part 1');
    console.log(part1(program));

    console.log('Part 2');
    console.log(part2(program));
}
