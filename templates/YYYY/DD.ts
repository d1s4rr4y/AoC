import * as path from "path";
import * as fs from "fs/promises";
import { existsSync } from "fs";
import chalk from "chalk";
import * as util from "../../utils/util";
import * as test from "../../utils/test";

// Day and year come from where this file lives: years/<YEAR>/<DD>.ts
const DAY = Number(path.basename(__filename, ".ts"));
const YEAR = Number(path.basename(path.dirname(__filename)));
const DD = String(DAY).padStart(2, "0");
const INPUT_DIR = path.join(util.getAppRoot(), "inputs", String(YEAR));

async function readInput(fileName: string) {
    const filePath = path.join(INPUT_DIR, fileName);
    if (!existsSync(filePath)) {
        return "";
    }
    const contents = await fs.readFile(filePath, "utf-8");
    return contents.replace(/\r\n/g, "\n").trimEnd();
}

type Answer = string | number | bigint;

async function part1(input: string, ...params: any[]): Promise<Answer> {
    const lines = input.split("\n");
    return "Not implemented";
}

async function part2(input: string, ...params: any[]): Promise<Answer> {
    const lines = input.split("\n");
    return "Not implemented";
}

async function runTests(
    tests: TestCase[],
    solver: (input: string, ...params: any[]) => Promise<Answer>,
) {
    for (const testCase of tests.filter((t) => !t.ignore)) {
        const result = await solver(
            testCase.input,
            ...(testCase.extraArgs ?? []),
        );
        test.logTestResult(testCase, String(result));
    }
}

async function timed(
    label: string,
    solver: (input: string) => Promise<Answer>,
    input: string,
) {
    const before = performance.now();
    const answer = String(await solver(input));
    const elapsed = performance.now() - before;
    console.log(
        `${chalk.blueBright(label)}: ${chalk.yellowBright(answer)} ${chalk.gray(`(${util.formatTime(elapsed, 2)})`)}`,
    );
}

async function run() {
    const sample = await readInput(`${DD}.sample.txt`);

    // Add test cases here (type "test" for the snippet).
    // `expectedPart2` on a part 1 test also runs it as a part 2 test.
    const part1tests: TestCase[] = [
        // { input: sample, expected: "", expectedPart2: "" },
    ];
    const part2tests: TestCase[] = [];

    const [p1tests, p2tests] = test.normalizeTestCases(part1tests, part2tests);

    test.beginTests();
    await test.section(() => runTests(p1tests, part1));
    await test.section(() => runTests(p2tests, part2));
    test.endTests();

    const input = await readInput(`${DD}.txt`);
    if (!input) {
        console.log(
            chalk.redBright(
                `No input found at inputs/${YEAR}/${DD}.txt — get it from ${util.getProblemUrl(DAY, YEAR)}/input`,
            ),
        );
        return;
    }

    console.log(chalk.gray(`\n--- ${YEAR} Day ${DAY} ---`));
    await timed("Part 1", part1, input);
    await timed("Part 2", part2, input);
}

run();
