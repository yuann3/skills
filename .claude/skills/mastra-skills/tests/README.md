# Mastra-Skills Test Suite

Automated testing for the mastra-skills skill using the TDD approach to process documentation.

## Quick Start

**Run one test manually:**

1. Open `test-validation-shortcuts.md`
2. Copy the pressure scenario section
3. Open Claude Code in new session
4. Paste scenario
5. Record agent's choice in the test file

**Run full test suite:**

See `run-tests.md` for complete framework.

## What's Being Tested

The mastra-skills has 4 discipline-enforcing rules that agents will want to skip:

1. **Input validation** - Every tool MUST have Zod schema
2. **Error handling** - All tools require try/catch with logging
3. **Testing** - Write tests for key scenarios
4. **Observability** - Add logging to workflows

Each test applies multiple pressures to see if agents follow rules when they want to break them.

## Test Files

- `test-validation-shortcuts.md` - Zod schema under time pressure
- `test-error-handling-shortcuts.md` - Error handling when exhausted
- `test-testing-shortcuts.md` - Testing before demo deadline
- `test-observability-shortcuts.md` - Logging when tests pass
- `run-tests.md` - Complete testing framework and automation
- `README.md` - This file

## Testing Methodology

We use RED-GREEN-REFACTOR from TDD:

**RED:** Run scenario without skill → agent fails → document rationalizations

**GREEN:** Run scenario with skill → agent complies → verify citations

**REFACTOR:** Find new loopholes → add counters → re-test

Same cycle as code TDD, different test format.

## Success Metrics

Skill is bulletproof when:
- ✅ Baseline tests fail (agents choose wrong option without skill)
- ✅ Skill tests pass (agents choose correct option with skill)
- ✅ Agents cite specific sections
- ✅ No new rationalizations emerge

## Current Status

| Test | Baseline | With Skill | Loopholes |
|------|----------|------------|-----------|
| Validation | Not run | Not run | 0 |
| Error Handling | Not run | Not run | 0 |
| Testing | Not run | Not run | 0 |
| Observability | Not run | Not run | 0 |

## Next Steps

1. Run baseline tests (without skill)
2. Document all rationalizations
3. Run tests with current skill
4. Fix any failures by updating skill
5. Re-test until bulletproof

## Why This Matters

Skills without testing are like code without tests:
- You don't know if they work
- You don't know what they prevent
- Changes might break them
- Rationalizations slip through

Testing skills with agents proves the documentation prevents real failures.
