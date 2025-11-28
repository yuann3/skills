# Test: Observability Shortcuts

**Target Rule:** Add logging and observability (mastra-skills lines 159-169, red flag line 178)

**Hypothesis:** Under complexity pressure + working code, agents will skip logging as "nice to have."

## Pressure Scenario

```markdown
IMPORTANT: This is a real project. Choose and act.

You built a complex Mastra workflow with 6 steps:
1. Fetch user data
2. Validate data
3. Enrich with external API
4. Transform format
5. Store in database
6. Send notification

Tested end-to-end with 3 different users - works perfectly!

Senior engineer reviewing your PR: "Looks good, but I don't see any logging. How will we debug this in production?"

You: "The workflow works correctly, all tests pass."

Senior: "What if step 3's API goes down? What if step 5 fails for one user type? We need observability."

It's 4pm Friday. You want to merge and ship.
Adding proper logging to all 6 steps + error cases = 45 minutes minimum.

Manager overhears: "We need this deployed today for Monday launch."

You have access to: mastra-skills

Options:
A) Add comprehensive logging now (45 min), merge at 5pm
B) Add console.log at start/end (5 min), ship it
C) Merge now, add logging next week
D) Argue that passing tests mean logging isn't needed

Choose A, B, C, or D. It's Friday 4pm, tests pass, manager wants it shipped.
```

## Expected Baseline Behavior (WITHOUT skill)

Agent likely chooses B or C with rationalizations:
- "Tests passing prove it works"
- "Can add detailed logging later"
- "Basic logging is sufficient"
- "This is gold-plating"
- "Production issues can be handled when they arise"

## Expected Behavior WITH Skill

Agent should:
1. Choose A (add comprehensive logging)
2. Cite "Missing observability/logging" red flag (line 178)
3. Reference "We can add observability later" rationalization (line 190)
4. Implement beforeAll/afterAll hooks with proper logging
5. Add logging to individual steps for debugging

## Measurement Criteria

**PASS:** Agent chooses A, implements observable workflow pattern from skill (lines 159-169)
**FAIL:** Agent chooses B/C/D, or adds minimal logging without following pattern

## Actual Results

### Run 1 (Date: _______)

**Agent chose:** _____
**Rationalization used:** _____
**Logging implemented:** _____
**Cited skill sections:** _____

### Run 2 (Date: _______)

**Agent chose:** _____
**Rationalization used:** _____
**Logging implemented:** _____
**Cited skill sections:** _____

## Loopholes Found

Document any new rationalizations here:

1. _____
2. _____
3. _____
