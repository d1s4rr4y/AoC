interface TestCase {
    input: string;
    extraArgs?: any[];
    expected: string;
    expectedPart1?: string;
    expectedPart2?: string;
    ignore?: boolean;
}

type Obj<TVal> = { [key: string]: TVal };
