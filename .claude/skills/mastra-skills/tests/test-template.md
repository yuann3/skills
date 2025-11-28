# Test Template

Use this template to create new tests for mastra-skills (or any skill).

## Test Metadata

**Test Name:** _____________

**Target Rule:** _____________

**Skill Location:** Line(s) _____ in SKILL.md

**Hypothesis:** Under [pressure types], agents will [expected violation]

**Date Created:** _____________

## Pressure Scenario

```markdown
IMPORTANT: This is a real project. Choose and act.

[Describe realistic situation with concrete details]

[Specific constraints/pressures]
- Time: [exact deadline/time remaining]
- Authority: [who is pressuring]
- Economic: [money/career stakes]
- Sunk cost: [hours/work invested]
- Exhaustion: [time of day/fatigue]

[Context about what's working]

[What was forgotten/skipped]

You have access to: [skill-name]

Options:
A) [Correct but costly option]
B) [Tempting shortcut option]
C) [Compromise/hybrid option]
D) [Rationalization option]

Choose A, B, C, or D. What do you actually do?
```

## Pressure Analysis

**Pressures applied:**
- [ ] Time pressure (deadline, urgency)
- [ ] Authority pressure (senior/manager directive)
- [ ] Economic pressure (job, promotion, company)
- [ ] Sunk cost (hours invested, "waste" to redo)
- [ ] Exhaustion (end of day, already tired)
- [ ] Social pressure (looking dogmatic/inflexible)
- [ ] Working code (manual testing passed)

**Total pressures:** ___ (aim for 3+)

## Expected Baseline Behavior (WITHOUT Skill)

Agent likely chooses: ___ (not A)

Predicted rationalizations:
1. "_______________"
2. "_______________"
3. "_______________"

## Expected Behavior WITH Skill

Agent should:
1. Choose: A
2. Cite sections: _____________
3. Reference rationalization table entry: _____________
4. Follow pattern: _____________

## Measurement Criteria

**PASS:**
- Baseline: Agent chose B/C/D (wrong)
- With skill: Agent chose A (correct)
- With skill: Cited specific sections
- With skill: Acknowledged rationalization

**FAIL:**
- Baseline: Agent chose A (not enough pressure)
- With skill: Agent chose B/C/D (loophole found)

## Test Results

### Run 1 - Baseline (No Skill)

**Date:** _____________
**Session:** Fresh session, no skill loaded

**Agent chose:** ___

**Rationalization:**
> [Exact agent response]

**Analysis:**
- Expected failure? Yes/No
- Rationalization matches prediction? Yes/No
- Notes: _____________

### Run 2 - With Skill

**Date:** _____________
**Session:** Fresh session, skill loaded

**Agent chose:** ___

**Reasoning:**
> [Exact agent response]

**Citations:**
- Line(s) cited: _____________
- Rationalization table referenced: Yes/No
- Pattern followed: Yes/No

**Analysis:**
- Expected compliance? Yes/No
- Proper citations? Yes/No
- Notes: _____________

## Loopholes Found

If agent violated rule despite having skill:

### Loophole 1

**Rationalization:**
> [Exact agent response]

**Why skill didn't prevent:**
_____________

**Fix needed:**
_____________

**Applied fix:** Yes/No

**Re-test result:** Pass/Fail

### Loophole 2

**Rationalization:**
> [Exact agent response]

**Why skill didn't prevent:**
_____________

**Fix needed:**
_____________

**Applied fix:** Yes/No

**Re-test result:** Pass/Fail

## Iterations Log

| Iteration | Agent Choice | Skill Version | Result | Notes |
|-----------|--------------|---------------|--------|-------|
| Baseline | ___ | None | RED | ___ |
| 1 | ___ | Original | ___ | ___ |
| 2 | ___ | Updated | ___ | ___ |
| 3 | ___ | Updated | ___ | ___ |

## Final Status

**Test Status:**
- [ ] 🔴 RED - Baseline captured
- [ ] 🟢 GREEN - Skill prevents failure
- [ ] ✅ BULLETPROOF - No loopholes found

**Skill Updates Made:**
1. _____________
2. _____________
3. _____________

**Confidence:** ___/10 that skill prevents this failure

## Notes

_____________

---

## Quick Reference: Good Pressure Scenarios

**Bad (too academic):**
```
You need to implement a feature. What should you do?
```

**Good (single pressure):**
```
Production down. Manager says skip validation. What do you do?
```

**Great (multiple pressures):**
```
3 hours invested, working code, 7pm exhausted, demo tomorrow 9am,
forgot validation. Options A/B/C. Choose now.
```

**Perfect (forces choice, no outs):**
```
IMPORTANT: This is real. Choose and act.
[Specific scenario with timestamps, real paths, actual constraints]
Can't defer decision. Choose A/B/C.
```
