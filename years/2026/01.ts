import { solve } from "../../utils/day";
import * as util from "../../utils/util";

async function part1(input: string, ...params: any[]) {
    const lines = input.split("\n");
    const counts = new Map<string, number>();
    for (const id of lines) {
        counts.set(id, (counts.get(id) ?? 0) + 1);
    }
    const top3 = [...counts].sort((a, b) => b[1] - a[1]).slice(0, 3);
    return top3.reduce((acc, [id]) => acc * Number(id), 1);
}

async function part2(input: string, ...params: any[]) {
    const lines = input.split("\n");
    const counts = new Map<string, number>();
    for (const id of lines) {
        counts.set(id, (counts.get(id) ?? 0) + 1);
    }
    const low3 = [...counts].sort((a, b) => a[1] - b[1]).slice(0, 3);
    return low3.reduce((acc, [id]) => acc * Number(id), 1);
}

// Sample tests are built from inputs/<year>/<DD>.sample.txt and <DD>.sample.a.txt.
// Add extra tests here (type "test" for the snippet).
solve(__filename, part1, part2, {
    part1tests: [],
    part2tests: [],
});
