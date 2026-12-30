import assert from "node:assert/strict";
import { test } from "node:test";
import { max, min } from "./util";

test("max returns the first negative maximum and all matching indexes", () => {
    const rows = [{ n: -7 }, { n: -2 }, { n: -2 }];
    const result = max(rows, (row) => row.n, true);
    assert.equal(result.elem, rows[1]);
    assert.equal(result.value, -2);
    assert.equal(result.index, 1);
    assert.deepEqual(result.allIndexes, [1, 2]);
});

test("max finds zero even when no element is positive", () => {
    assert.deepEqual(max([0, 0]), {
        index: 0,
        value: 0,
        elem: 0,
        allIndexes: [],
    });
});

test("min and max select values at the numeric boundaries", () => {
    assert.equal(min([Number.MAX_VALUE]).index, 0);
    assert.equal(min([Infinity]).index, 0);
    assert.equal(max([-Infinity]).index, 0);
});
