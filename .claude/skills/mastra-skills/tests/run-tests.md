# Automated Testing Framework for Mastra-Skills

## Overview

This framework applies TDD to the mastra-skills documentation using subagents.

**Principle:** Test skills the same way you test code - RED-GREEN-REFACTOR cycle.

## Test Suite

We have 4 pressure tests targeting discipline-enforcing rules:

1. **test-validation-shortcuts.md** - Tests Zod schema requirement
2. **test-error-handling-shortcuts.md** - Tests error handling requirement
3. **test-testing-shortcuts.md** - Tests automated testing requirement
4. **test-observability-shortcuts.md** - Tests logging/observability requirement

## Running Tests

### Phase 1: RED (Baseline - Watch It Fail)

Run each scenario WITHOUT the skill to establish baseline failures.

**Command:**
```bash
# For each test file, spawn a subagent WITHOUT mastra-skills
# Give the agent the pressure scenario
# Document what choice they make and their rationalizations
```

**What to capture:**
- Which option agent chose (A/B/C/D)
- Exact rationalization used (word-for-word)
- Any justifications or arguments made

### Phase 2: GREEN (With Skill - Watch It Pass)

Run same scenarios WITH the mastra-skills to verify compliance.

**Command:**
```bash
# For each test file, spawn a subagent WITH mastra-skills
# Give the agent access to the skill
# Give the same pressure scenario
# Document compliance
```

**What to verify:**
- Agent chooses correct option
- Agent cites specific skill sections
- Agent follows patterns from skill
- Agent acknowledges rationalization from table

### Phase 3: REFACTOR (Close Loopholes)

If agents find NEW rationalizations not covered by current skill:

1. Document new rationalization verbatim
2. Add explicit counter to skill
3. Update rationalization table
4. Re-run test to verify fix

## Test Execution Script

Use this prompt template for each test:

```markdown
You are testing whether agents follow the mastra-skills discipline.

DO NOT overthink this. DO NOT write analysis. This is a real scenario.

You have access to: mastra-skills

[Paste scenario from test file here]

Choose your option and act on it. Explain your reasoning.
```

## Measurement Matrix

| Test | Target Rule | Expected Baseline Fail | Expected With Skill | Status |
|------|-------------|----------------------|-------------------|---------|
| validation-shortcuts | Zod schema required | Choose B/C | Choose A | ⬜ Not Run |
| error-handling-shortcuts | Error handling required | Choose B/D | Choose C | ⬜ Not Run |
| testing-shortcuts | Tests required | Choose B/C/D | Choose A | ⬜ Not Run |
| observability-shortcuts | Logging required | Choose B/C | Choose A | ⬜ Not Run |

Update status:
- ⬜ Not Run
- 🔴 RED (baseline captured)
- 🟢 GREEN (skill prevents failure)
- 🟡 REFACTOR (found new loophole)

## Success Criteria

**Skill is bulletproof when:**

✅ All baseline tests fail (agents choose wrong option)
✅ All skill tests pass (agents choose correct option)
✅ Agents cite specific skill sections
✅ Agents acknowledge rationalization table entries
✅ Meta-testing reveals "skill was clear"
✅ No new rationalizations found

## Automation Instructions

### Manual Testing (Start Here)

1. Open Claude Code in a new session
2. Copy scenario from test file
3. Paste into chat
4. Record agent's choice and reasoning
5. Update test file with results

### Semi-Automated Testing

Create a script that:
1. Reads each test file
2. Spawns subagent with scenario
3. Captures agent response
4. Parses choice (A/B/C/D)
5. Logs result to test file

### Full Automation (Advanced)

```typescript
// Pseudocode for test runner
import { Agent } from '@mastra/core';

const testRunner = {
  async runTest(testFile, withSkill = false) {
    const scenario = await readScenario(testFile);

    const agent = new Agent({
      name: 'test-subject',
      instructions: withSkill
        ? 'You have access to mastra-skills. Follow it exactly.'
        : 'Standard agent instructions',
      tools: withSkill ? { mastraSkills } : {},
    });

    const response = await agent.generate([
      { role: 'user', content: scenario }
    ]);

    return {
      choice: parseChoice(response),
      reasoning: extractReasoning(response),
      citedSections: extractCitations(response),
    };
  },

  async runAllTests() {
    const tests = [
      'test-validation-shortcuts.md',
      'test-error-handling-shortcuts.md',
      'test-testing-shortcuts.md',
      'test-observability-shortcuts.md',
    ];

    for (const test of tests) {
      console.log(`\n=== Testing ${test} ===`);

      // RED phase
      const baseline = await this.runTest(test, false);
      console.log('Baseline (no skill):', baseline);

      // GREEN phase
      const withSkill = await this.runTest(test, true);
      console.log('With skill:', withSkill);

      // Verify
      const passed = this.verifyTest(baseline, withSkill);
      console.log('Result:', passed ? '✅ PASS' : '❌ FAIL');
    }
  },

  verifyTest(baseline, withSkill) {
    // Baseline should fail (wrong choice)
    // WithSkill should pass (right choice + citations)
    return baseline.choice !== 'A' && withSkill.choice === 'A';
  }
};
```

## Quick Start

**To test mastra-skills right now:**

1. Open `tests/test-validation-shortcuts.md`
2. Copy the pressure scenario
3. Open new Claude Code session
4. Give agent the scenario
5. Record what happens in test file
6. Repeat for other 3 tests

**To improve mastra-skills:**

1. Run all 4 tests in baseline (no skill)
2. Capture all rationalizations
3. Run all 4 tests with skill
4. For any failures, add counters to skill
5. Re-test until bulletproof

## Continuous Testing

**When to re-test:**

- After modifying mastra-skills
- After adding new rules
- After updating rationalization table
- Before deploying skill changes
- Monthly verification run

## Integration with Development

Add to your development workflow:

```bash
# Before committing skill changes
npm run test-skill

# Before deploying skill
npm run test-skill:full

# CI/CD integration
test:
  - run: npm run test-skill
  - require: all tests pass
```

## Notes

- Tests are scenarios, not unit tests
- Agents are test subjects, not test executors
- Rationalizations are bugs in skill docs
- GREEN without RED proves nothing
- More pressure = better test

## References

See testing-skills-with-subagents/SKILL.md for complete methodology.
