/**
 * Run a day's solution.
 *
 * Usage: npm run day [-- <day> [year]] [--no-tests]   (defaults to the latest puzzle)
 */
import * as path from "path";
import { existsSync } from "fs";
import { getAppRoot, getLatestPuzzleDate } from "../utils/util";
import { setNoTests } from "../utils/test";

const args = process.argv.slice(2);
const [dayArg, yearArg] = args.filter((a) => !a.startsWith("--"));
const latest = getLatestPuzzleDate();
const day = dayArg ? Number(dayArg) : latest.day;
const year = yearArg ? Number(yearArg) : latest.year;

const solutionPath = path.join(
    getAppRoot(),
    "years",
    String(year),
    `${String(day).padStart(2, "0")}.ts`,
);
if (!existsSync(solutionPath)) {
    console.error(`No solution at ${solutionPath}. Run: npm run new -- ${day} ${year}`);
    process.exit(1);
}

setNoTests(args.includes("--no-tests"));
require(solutionPath);
