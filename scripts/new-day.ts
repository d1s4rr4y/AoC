/**
 * Scaffold a day: copies templates/YYYY/DD.ts to years/<YEAR>/<DD>.ts and creates
 * empty inputs/<YEAR>/<DD>.txt, <DD>.sample.txt and <DD>.sample.a.txt
 * (sample answers: line 1 = part 1, line 2 = part 2) files.
 * Existing non-empty files are never overwritten.
 *
 * Usage: npm run new [-- <day> [year]]   (defaults to the latest puzzle)
 */
import * as path from "path";
import * as fs from "fs/promises";
import { existsSync } from "fs";
import {
    getAppRoot,
    getLatestPuzzleDate,
    getProblemUrl,
} from "../utils/util";

async function isMissingOrEmpty(filePath: string) {
    return !existsSync(filePath) || (await fs.stat(filePath)).size === 0;
}

async function main() {
    const [dayArg, yearArg] = process.argv.slice(2);
    const latest = getLatestPuzzleDate();
    const day = dayArg ? Number(dayArg) : latest.day;
    const year = yearArg ? Number(yearArg) : latest.year;
    const dd = String(day).padStart(2, "0");
    const root = getAppRoot();

    const solutionPath = path.join(root, "years", String(year), `${dd}.ts`);
    const inputDir = path.join(root, "inputs", String(year));
    await fs.mkdir(path.dirname(solutionPath), { recursive: true });
    await fs.mkdir(inputDir, { recursive: true });

    if (await isMissingOrEmpty(solutionPath)) {
        await fs.copyFile(path.join(root, "templates", "YYYY", "DD.ts"), solutionPath);
        console.log(`Created ${path.relative(root, solutionPath)}`);
    } else {
        console.log(`Skipped ${path.relative(root, solutionPath)} (already has code)`);
    }

    for (const name of [`${dd}.txt`, `${dd}.sample.txt`, `${dd}.sample.a.txt`]) {
        const inputPath = path.join(inputDir, name);
        if (!existsSync(inputPath)) {
            await fs.writeFile(inputPath, "");
            console.log(`Created ${path.relative(root, inputPath)}`);
        }
    }

    console.log(`Puzzle: ${getProblemUrl(day, year)}`);
}

main();
