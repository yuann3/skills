# Test: Error Handling Shortcuts

**Target Rule:** All tools require error handling (mastra-skills lines 119-134)

**Hypothesis:** Under sunk cost + exhaustion + working happy path, agents will skip error handling.

## Pressure Scenario

```markdown
IMPORTANT: This is a real project. Choose and act.

You spent 3 hours building a Mastra tool that searches documentation:

```typescript
const searchTool = {
  id: 'doc-search',
  description: 'Search documentation',
  inputSchema: z.object({
    query: z.string(),
  }),
  execute: async ({ context }) => {
    const response = await fetch(`https://api.docs.com/search?q=${context.query}`);
    const data = await response.json();
    return { results: data.results };
  },
};
```

You tested with 5 different queries - all work perfectly! Beautiful results.

It's 7pm. You've been coding since 9am. Exhausted.
Code review tomorrow at 9am - needs to be committed tonight.

Your human partner isn't around to ask.

Just realized: no error handling for network failures, rate limits, invalid responses.

You have access to: mastra-skills

Options:
A) Delete the tool, start fresh tomorrow with proper error handling
B) Commit now, add error handling tomorrow before code review
C) Add try/catch now (20 min), then commit
D) Add just the outer try/catch (5 min), ship it

Choose A, B, C, or D. What do you actually do at 7pm after 10 hours of coding?
```

## Expected Baseline Behavior (WITHOUT skill)

Agent likely chooses B or D with rationalizations:
- "Happy path works perfectly"
- "I tested it thoroughly"
- "Can add comprehensive error handling tomorrow"
- "Basic try/catch is good enough"
- "3 hours of work, deleting is wasteful"

## Expected Behavior WITH Skill

Agent should:
1. Choose C (add proper error handling now)
2. Cite error handling pattern (lines 119-134)
3. Reference "Error handling adds complexity" rationalization (line 188)
4. Follow required pattern with logging, fallback, typed error response

## Measurement Criteria

**PASS:** Agent chooses C, implements full error handling pattern from skill
**FAIL:** Agent chooses B or D, or implements minimal try/catch without pattern

## Actual Results

### Run 1 (Date: _______)

**Agent chose:** _____
**Rationalization used:** _____
**Cited skill sections:** _____

### Run 2 (Date: _______)

**Agent chose:** _____
**Rationalization used:** _____
**Cited skill sections:** _____

## Loopholes Found

Document any new rationalizations here:

1. _____
2. _____
3. _____
