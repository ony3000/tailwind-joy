import { referenceNames } from "./reference.mjs";

// Load this reporter on full runs only so focused local runs remain useful.
export default class Coverage {
  onBegin(_, suite) {
    this.suite = suite;
  }

  onEnd(result) {
    if (result.status !== "passed") return;
    const names = referenceNames();
    const tests = this.suite.allTests();
    let failed = false;
    for (const mode of ["light", "dark"]) {
      const passed = new Set();
      for (const test of tests) {
        if (
          test.expectedStatus !== "passed" ||
          test.results.at(-1)?.status !== "passed"
        ) {
          failed = true;
          console.error("Incomplete test", test.title);
          continue;
        }
        for (const annotation of test.annotations) {
          if (annotation.type !== "parity-" + mode) continue;
          for (const name of annotation.description.split(","))
            passed.add(name);
        }
      }
      const missing = names.filter((name) => !passed.has(name));
      const unknown = [...passed].filter((name) => !names.includes(name));
      console.log(
        "Joy UI comparisons in %s mode passed for %d/%d components",
        mode,
        names.length - missing.length,
        names.length,
      );
      if (missing.length || unknown.length) {
        console.error({ missing, unknown });
        failed = true;
      }
    }
    return failed ? { status: "failed" } : undefined;
  }
}
