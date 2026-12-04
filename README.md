# AoC

Advent of Code solutions

## Usage

```sh
npm run new                 # scaffold today's puzzle (or: npm run new -- 5 2026)
npm run day                 # run today's solution with tests (or: npm run day -- 5 2026)
npm run day -- 5 --no-tests # skip the test cases
npm run typecheck
```

- Solutions: `years/<year>/<DD>.ts`, copied from `templates/YYYY/DD.ts`. Day and year are read from the file path.
- Inputs: `inputs/<year>/<DD>.txt` and `<DD>.sample.txt` (git-ignored).
- Sample tests: put the sample's expected answers in `inputs/<year>/<DD>.sample.a.txt`, part 1 on line 1 and part 2 on line 2. A test runs for each part that has an answer.
