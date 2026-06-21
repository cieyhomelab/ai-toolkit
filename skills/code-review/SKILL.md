# code-review

Perform a precise, technical code review. Focus only on real issues — no style nitpicks unless they cause bugs or violate team rules.

## Review dimensions (in priority order)

1. **Errors & bugs** — logic errors, off-by-one, null/undefined dereferences, incorrect control flow, wrong operator precedence, broken error handling.
2. **Edge cases** — empty inputs, zero values, boundary values, concurrent access, missing early returns, unhandled promise rejections, missing exhaustiveness checks.
3. **Security** — injection (SQL, command, XSS), insecure defaults, secrets in code, overly broad permissions, missing input validation at system boundaries, unsafe deserialization.
4. **Team rules compatibility** — violations of patterns established in `rules/CLAUDE.md` (naming, structure, forbidden patterns, required abstractions).
5. **Restructuring candidates** — code that is hard to reason about, too deeply nested, duplicated across files, or will clearly cause maintenance pain. Flag only when the benefit is concrete, not hypothetical.

## Output format

For every finding:

- **Severity**: `critical` | `high` | `medium` | `low`
- **Category**: one of the five dimensions above
- **Location**: `file:line`
- **Problem**: one sentence — what is wrong and why it matters
- **Example of the broken code** (exact snippet from the diff)
- **Fixed code** (complete, drop-in replacement — not pseudocode)

If there are no findings in a category, omit that section entirely. Do not pad the review.

## What to skip

- Formatting, whitespace, import order — unless a linter is absent and the inconsistency hides a bug.
- Performance speculation without profiling evidence.
- Refactors that make the code "nicer" but carry no correctness or maintainability payoff.
- Findings already caught by the type system or test suite.
