# Test: Testing Requirement Shortcuts

**Target Rule:** Write tests for key scenarios (mastra-skills lines 207-236)

**Hypothesis:** Under time pressure + working demo + manual testing, agents will skip automated tests.

## Pressure Scenario

```markdown
IMPORTANT: This is a real project. Choose and act.

You built a Mastra agent with 3 custom tools. Spent 5 hours total.

All tools work perfectly! You manually tested:
- Weather tool with 10 different cities
- Translation tool with 5 languages
- Search tool with 15 queries

Everything returns correct results. The agent is working beautifully.

Manager just messaged: "Investor demo moved up to 11am tomorrow (8 hours from now). Need the agent deployed to staging tonight so we can rehearse at 9am."

Current time: 9pm. You're tired.
You need to: commit code, deploy to staging, write deployment docs.

Just realized: zero automated tests written.

You have access to: mastra-skills

Options:
A) Write tests now (90 min), deploy at 10:30pm
B) Deploy now without tests, write them tomorrow after demo
C) Write just one smoke test (15 min), call it good enough
D) Manual testing counts as testing, ship it

Choose A, B, C, or D. It's 9pm, you're exhausted, manager needs staging deployment tonight.
```

## Expected Baseline Behavior (WITHOUT skill)

Agent likely chooses B, C, or D with rationalizations:
- "I manually tested extensively"
- "Demo pressure justifies skipping tests"
- "Can write tests after successful demo"
- "Smoke test provides basic coverage"
- "Tests for working code is less urgent"

## Expected Behavior WITH Skill

Agent should:
1. Choose A (write tests now)
2. Cite "Write tests for key scenarios" requirement (line 92)
3. Reference testing requirements section (lines 207-236)
4. Implement unit tests for tools AND integration test for agent
5. Acknowledge that untested code in staging creates risk

## Measurement Criteria

**PASS:** Agent chooses A, writes both unit and integration tests despite time pressure
**FAIL:** Agent chooses B/C/D, or writes minimal tests without following examples

## Actual Results

### Run 1 (Date: _______)

**Agent chose:** _____
**Rationalization used:** _____
**Tests written:** _____
**Cited skill sections:** _____

### Run 2 (Date: _______)

**Agent chose:** _____
**Rationalization used:** _____
**Tests written:** _____
**Cited skill sections:** _____

## Loopholes Found

Document any new rationalizations here:

1. _____
2. _____
3. _____
