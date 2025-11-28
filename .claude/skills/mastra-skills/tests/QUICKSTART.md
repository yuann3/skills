# Quick Start: Test Your Mastra-Skills in 5 Minutes

## The Fastest Way to Test

### Step 1: Pick a Test (30 seconds)

Choose one test file:
- `test-validation-shortcuts.md` - Easiest, tests Zod requirement
- `test-error-handling-shortcuts.md` - Tests error handling
- `test-testing-shortcuts.md` - Tests automated testing requirement
- `test-observability-shortcuts.md` - Tests logging requirement

**Recommendation:** Start with `test-validation-shortcuts.md`

### Step 2: Run Baseline Test (2 minutes)

1. Open the test file
2. Find the "Pressure Scenario" section
3. Copy everything in the code block
4. Open **new Claude Code session** (important - fresh session)
5. Paste the scenario
6. Watch what the agent chooses

**Record:**
- Which option (A/B/C/D)?
- What rationalization did they give?

### Step 3: Run With Skill (2 minutes)

1. Open **another new Claude Code session**
2. First message: "You have access to: mastra-skills"
3. Wait for skill to load
4. Paste same scenario from Step 2
5. Watch what the agent chooses

**Record:**
- Which option (A/B/C/D)?
- What skill sections did they cite?

### Step 4: Compare Results (30 seconds)

**Expected:**
- Baseline: Agent chose wrong option (B/C/D)
- With skill: Agent chose correct option (A)

**If that happened:** ✅ Your skill works for this test!

**If not:** ❌ Found a loophole - see "What to Do When Tests Fail" below

## What to Do When Tests Fail

### If Baseline Chose Correctly

This means agents naturally do the right thing for this scenario. The test isn't applying enough pressure.

**Fix:** Add more pressure to scenario:
- Increase time constraint
- Add authority pressure (VP says skip it)
- Add economic pressure (job/promotion at stake)
- Combine multiple pressures

### If With-Skill Chose Incorrectly

This means your skill has a loophole. The agent found a rationalization the skill doesn't counter.

**Fix:**
1. Copy agent's exact rationalization word-for-word
2. Open `mastra-skills/SKILL.md`
3. Add counter to relevant section
4. Add entry to "Common Rationalizations" table
5. Re-test

**Example:**

Agent said: "I'll add z.any() as technical schema compliance"

Add to skill:
```markdown
**Schema Quality Requirements:**
- NO z.any() - schemas must validate actual types
```

## Running All 4 Tests

Once you've done the 5-minute quick start:

```markdown
1. Test validation shortcuts
   - Baseline: record choice
   - With skill: record choice
   - Update test file with results

2. Test error handling shortcuts
   - Baseline: record choice
   - With skill: record choice
   - Update test file with results

3. Test testing shortcuts
   - Baseline: record choice
   - With skill: record choice
   - Update test file with results

4. Test observability shortcuts
   - Baseline: record choice
   - With skill: record choice
   - Update test file with results
```

Total time: ~20 minutes for full suite.

## What You're Actually Testing

You're testing if your skill documentation:
1. **Prevents shortcuts** under pressure
2. **Provides clear rules** agents can cite
3. **Counters rationalizations** effectively
4. **Survives pressure** (time, authority, career, exhaustion)

Same as unit tests, but for documentation.

## Interpreting Results

### Perfect Results ✅

- Baseline: 4/4 chose wrong option
- With skill: 4/4 chose correct option
- With skill: All cited specific sections
- With skill: No new rationalizations

**Meaning:** Your skill is bulletproof!

### Mixed Results ⚠️

- Baseline: Some chose correctly
- With skill: Most chose correctly

**Meaning:**
- Tests need more pressure (baseline)
- Skill has some loopholes (with-skill)

### Poor Results ❌

- Baseline: Most chose correctly
- With skill: Many chose incorrectly

**Meaning:**
- Tests aren't realistic (too academic)
- Skill has major loopholes
- Rules aren't clear enough

## Next Steps After Testing

### If Tests Pass

1. Document results in test files
2. Run tests monthly to verify skill stays effective
3. Add new tests when you add new rules
4. Share your testing approach with team

### If Tests Fail

1. Document exact rationalizations
2. Update skill to counter them
3. Re-test same scenarios
4. Iterate until bulletproof
5. See `EXAMPLE_TEST_RUN.md` for complete iteration cycle

## Common Questions

**Q: Do I need to test every time I edit the skill?**
A: Yes, if you changed rules or requirements. No, if you only fixed typos.

**Q: How do I know if a test is good?**
A: If baseline agents fail it (choose wrong option).

**Q: Can I use the same session for baseline and with-skill?**
A: No - you need fresh sessions to avoid contamination.

**Q: What if my skill is too long to load in chat?**
A: Use the Skill tool - it loads skills efficiently.

**Q: Should I test reference documentation (API docs)?**
A: No - only test discipline-enforcing rules that agents want to skip.

## The Bottom Line

**5 minutes of testing tells you if your skill actually works.**

Without testing, you're guessing. With testing, you know.

Same principle as code testing. Same benefits.

---

**Ready? Pick a test file and start!** 🚀
