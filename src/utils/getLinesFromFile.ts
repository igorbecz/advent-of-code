import {readFileSync, realpathSync} from 'node:fs';
import path from 'node:path';


const getEntryDir = () => {
    const entry = process.argv[1];
    if (!entry) {
        throw new Error('Entry script path not found in process.argv[1]');
    }
    return path.dirname(realpathSync(entry));
}

export const getLinesFromFile = (filename: string) => {
    const filePath = path.join(getEntryDir(), filename);
    const raw = readFileSync(filePath, 'utf-8');

    return raw.split('\n');
}

export const getLinesFromFileFullPath = (fullPath: string) => {
    const raw = readFileSync(fullPath, 'utf-8');

    return raw.split('\n');
}