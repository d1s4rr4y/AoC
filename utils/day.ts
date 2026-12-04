import * as path from "path";
import * as fs from "fs/promises";
import { existsSync } from "fs";
import chalk from "chalk";
import { formatTime, getAppRoot, getProblemUrl } from "./util";
import * as test from "./test";

export type Answer = string | number | bigint;
export type Solver = (input: string, ...params: any[]) => Promise<Answer> | Answer;

export interface SolveOptions {
    /** Extra test cases. `expectedPart2` on a part 1 test also runs it as a part 2 test. */
    part1tests?: TestCase[];
    part2tests?: TestCase[];
    /** Extra arguments for the sample tests, if the sample needs different parameters to the real input. */
    sampleArgs?: any[];
}

/**
 * Reads a file from inputs/<year>/, normalising line endings and trimming
 * trailing whitespace. Returns "" if the file doesn't exist.
 */
export async function readInput(year: number, fileName: string) {
    const filePath = path.join(getAppRoot(), "inputs", String(year), fileName);
    if (!existsSync(filePath)) {
        return "";
    }
    const contents = await fs.readFile(filePath, "utf-8");
    return contents.replace(/\r\n/g, "\n").trimEnd();
}

/**
 * Builds tests from inputs/<year>/<DD>.sample.txt (the sample input) and
 * <DD>.sample.a.txt (expected answers: line 1 = part 1, line 2 = part 2).
 * A part with no answer yet gets no test.
 */
export async function sampleTests(
    day: number,
    year: number,
    extraArgs: any[] = [],
): Promise<[TestCase[], TestCase[]]> {
    const dd = String(day).padStart(2, "0");
    const input = await readInput(year, `${dd}.sample.txt`);
    if (!input) {
        return [[], []];
    }
    const [part1Answer, part2Answer] = (await readInput(year, `${dd}.sample.a.txt`))
        .split("\n")
        .map((answer) => answer.trim());
    const toTests = (expected?: string): TestCase[] =>
        expected ? [{ input, expected, extraArgs }] : [];
    return [toTests(part1Answer), toTests(part2Answer)];
}

async function runTests(tests: TestCase[], solver: Solver) {
    for (const testCase of tests.filter((t) => !t.ignore)) {
        const result = await solver(testCase.input, ...(testCase.extraArgs ?? []));
        test.logTestResult(testCase, String(result));
    }
}

async function timed(label: string, solver: Solver, input: string) {
    const before = performance.now();
    const answer = String(await solver(input));
    const elapsed = performance.now() - before;
    console.log(
        `${chalk.blueBright(label)}: ${chalk.yellowBright(answer)} ${chalk.gray(`(${formatTime(elapsed, 2)})`)}`,
    );
}

/**
 * Runs a day's solution: sample tests and any extra tests, then both parts
 * against the real input with timings.
 * @param solutionFile Pass `__filename`. Day and year are read from its
 *   path: years/<year>/<DD>.ts
 */
export async function solve(
    solutionFile: string,
    part1: Solver,
    part2: Solver,
    options: SolveOptions = {},
) {
    const day = Number(path.basename(solutionFile, ".ts"));
    const year = Number(path.basename(path.dirname(solutionFile)));
    const dd = String(day).padStart(2, "0");

    const [samplePart1, samplePart2] = await sampleTests(day, year, options.sampleArgs);
    const [p1tests, p2tests] = test.normalizeTestCases(
        [...samplePart1, ...(options.part1tests ?? [])],
        [...samplePart2, ...(options.part2tests ?? [])],
    );

    test.beginTests();
    await test.section(() => runTests(p1tests, part1));
    await test.section(() => runTests(p2tests, part2));
    test.endTests();

    const input = await readInput(year, `${dd}.txt`);
    if (!input) {
        console.log(
            chalk.redBright(
                `No input found at inputs/${year}/${dd}.txt — get it from ${getProblemUrl(day, year)}/input`,
            ),
        );
        return;
    }

    console.log(chalk.gray(`\n--- ${year} Day ${day} ---`));
    await timed("Part 1", part1, input);
    await timed("Part 2", part2, input);
}
