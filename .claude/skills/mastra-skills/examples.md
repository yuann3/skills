# Mastra Examples

Official examples and common patterns for building Mastra agents, tools, and workflows.

## Official Examples

The complete and up-to-date examples are available in the official Mastra documentation:
**https://mastra.ai/docs/examples/**

## Quick Links to Official Examples

### Core Examples

- **Agent Examples** - https://mastra.ai/docs/examples/
  - Basic agent creation
  - Agents with tools
  - Multi-turn conversations
  - Streaming responses

- **Tool Examples** - https://mastra.ai/docs/examples/
  - Custom tool creation
  - API integration tools
  - Tool with complex schemas
  - Error handling in tools

- **Workflow Examples** - https://mastra.ai/docs/examples/
  - Sequential workflows
  - Parallel execution
  - Workflow hooks and observability
  - Conditional workflows

### Integration Examples

- **Integration Examples** - https://mastra.ai/docs/integrations/
  - Using built-in integrations
  - Custom integrations
  - Authentication patterns
  - Rate limiting

### GitHub Repository

The official Mastra repository contains complete example projects:
**https://github.com/mastra-ai/mastra**

Look for:
- `/examples` directory - Full example applications
- README files - Quick start examples
- Tests - Usage examples for each feature

## Common Patterns Quick Reference

While official examples provide complete implementations, here are common patterns you'll use frequently:

### Pattern 1: Basic Agent with Tool

```typescript
import { Agent } from '@mastra/core';
import { z } from 'zod';

const myTool = {
  id: 'my-tool',
  description: 'What this tool does',
  inputSchema: z.object({
    param: z.string(),
  }),
  execute: async ({ context }) => {
    // Implementation
    return { result: 'data' };
  },
};

const agent = new Agent({
  name: 'my-agent',
  instructions: 'Agent instructions',
  model: {
    provider: 'ANTHROPIC',
    name: 'claude-sonnet-4-5',
  },
  tools: { myTool },
});
```

📚 **Full examples:** https://mastra.ai/docs/examples/

### Pattern 2: Error Handling

```typescript
execute: async ({ context }) => {
  try {
    const result = await operation();
    return { success: true, data: result };
  } catch (error) {
    logger.error('Operation failed', { error, context });
    return {
      success: false,
      error: error.message,
      fallback: defaultValue,
    };
  }
}
```

📚 **Full examples:** https://mastra.ai/docs/examples/

### Pattern 3: Workflow with Steps

```typescript
import { Workflow } from '@mastra/core';

const workflow = new Workflow({
  name: 'my-workflow',
  triggerSchema: z.object({ input: z.string() }),
});

workflow
  .step({
    id: 'step1',
    execute: async ({ context }) => {
      return { result: 'data' };
    },
  })
  .then({
    id: 'step2',
    execute: async ({ context }) => {
      // Use context.step1.result
      return { final: 'result' };
    },
  })
  .commit();
```

📚 **Full examples:** https://mastra.ai/docs/workflows/

## Finding Examples by Use Case

| I want to... | Check These Examples |
|-------------|---------------------|
| Build a basic agent | https://mastra.ai/docs/agents/ |
| Create custom tools | https://mastra.ai/docs/tools/ |
| Integrate external APIs | https://mastra.ai/docs/integrations/ |
| Build workflows | https://mastra.ai/docs/workflows/ |
| Add memory to agents | https://mastra.ai/docs/memory/ |
| See complete projects | https://github.com/mastra-ai/mastra/tree/main/examples |

## Example Discovery Workflow

1. **Check official examples page** - https://mastra.ai/docs/examples/
2. **Review specific feature docs** - Each doc page has examples
3. **Browse GitHub examples** - https://github.com/mastra-ai/mastra
4. **Check integration docs** - https://mastra.ai/docs/integrations/

## Why Use Official Examples

✅ **Always up-to-date** with latest Mastra version
✅ **Complete and tested** - Guaranteed to work
✅ **Best practices** - Maintained by Mastra team
✅ **Version-compatible** - Matches your Mastra version
✅ **Copy-paste ready** - Full working examples

## This File's Purpose

While official examples provide complete implementations, this skill helps you:

### 1. Pattern Recognition

Know which patterns to use for common scenarios:
- Agent + Tool + Error Handling
- Sequential vs Parallel workflows
- Memory management
- Integration patterns

### 2. Best Practices

Apply these principles to any example:
- Always validate inputs with Zod
- Always handle errors gracefully
- Always log important operations
- Always test tools independently

### 3. Anti-Patterns to Avoid

Even when following examples, avoid:
- Tools without input validation
- Missing error handling
- Hardcoded credentials
- No logging or observability
- Unbounded memory growth
- Missing rate limiting for external APIs

### 4. Customization Guide

When adapting official examples:

**DO:**
- Copy the structure and pattern
- Adapt to your specific use case
- Add error handling if not present
- Add logging for debugging
- Add tests for your implementation

**DON'T:**
- Skip input validation
- Remove error handling
- Ignore best practices from SKILL.md
- Skip testing

## Common Example Adaptations

### Adapting a Tool Example

```typescript
// Official example structure
const exampleTool = {
  id: 'example',
  description: 'Example tool',
  inputSchema: z.object({ /* ... */ }),
  execute: async ({ context }) => { /* ... */ },
};

// Your adaptation checklist:
// ✓ Change id to match your use case
// ✓ Update description for your tool
// ✓ Modify inputSchema for your parameters
// ✓ Add error handling if not present
// ✓ Add logging
// ✓ Add rate limiting if calling external APIs
// ✓ Test with edge cases
```

### Adapting an Agent Example

```typescript
// Official example structure
const exampleAgent = new Agent({
  name: 'example',
  instructions: 'Example instructions',
  model: { /* ... */ },
  tools: { /* ... */ },
});

// Your adaptation checklist:
// ✓ Rename agent to match purpose
// ✓ Write specific, clear instructions
// ✓ Choose appropriate model
// ✓ Register your custom tools
// ✓ Configure memory if needed
// ✓ Add tests for key scenarios
```

### Adapting a Workflow Example

```typescript
// Official example structure
const exampleWorkflow = new Workflow({ /* ... */ });

// Your adaptation checklist:
// ✓ Update trigger schema for your input
// ✓ Add/remove steps as needed
// ✓ Use .after() for parallel steps
// ✓ Add beforeAll/afterAll for logging
// ✓ Handle errors in each step
// ✓ Test the complete workflow
```

## Learning Path

### 1. Start with Official Examples
Visit https://mastra.ai/docs/examples/ and find an example close to your use case.

### 2. Understand the Pattern
Read through the example and identify:
- What problem it solves
- How it's structured
- Which Mastra features it uses

### 3. Apply Best Practices
Review SKILL.md for:
- Required validations
- Error handling patterns
- Logging requirements
- Testing approach

### 4. Customize for Your Needs
Adapt the example while maintaining:
- Type safety
- Error handling
- Observability
- Testing

### 5. Reference as Needed
Keep these open while coding:
- Official example
- SKILL.md (best practices)
- reference.md (API links)

## Quick Reference: Example Types

### By Complexity

**Beginner Examples:**
- Simple Q&A agent
- Basic tool creation
- Sequential workflow

**Intermediate Examples:**
- Agent with multiple tools
- Parallel workflows
- Memory configuration
- API integrations

**Advanced Examples:**
- Multi-agent systems
- Complex workflows
- Custom integrations
- Streaming responses

### By Feature

**Agent Examples:**
- https://mastra.ai/docs/agents/

**Tool Examples:**
- https://mastra.ai/docs/tools/

**Workflow Examples:**
- https://mastra.ai/docs/workflows/

**Memory Examples:**
- https://mastra.ai/docs/memory/

**Integration Examples:**
- https://mastra.ai/docs/integrations/

## Tips for Using Examples

💡 **Copy, then customize** - Start with working code from official examples

💡 **Check version compatibility** - Ensure example matches your Mastra version

💡 **Read related docs** - Examples are better with context from feature docs

💡 **Test incrementally** - Get official example working first, then customize

💡 **Combine patterns** - Mix examples for complex use cases

## When Examples Aren't Enough

If official examples don't cover your use case:

1. **Check GitHub Issues** - https://github.com/mastra-ai/mastra/issues
2. **Review API docs** - https://mastra.ai/docs/api/
3. **Check community** - Discord/community links on https://mastra.ai
4. **Look at tests** - GitHub repo tests show advanced usage
5. **Follow SKILL.md patterns** - Apply best practices from this skill

## Contributing Examples

Found a useful pattern not in official examples?
Consider contributing back to the Mastra community:
- Submit to GitHub repository
- Share in community channels
- Document in your own projects

## Summary

**For implementation details:** → Official examples (https://mastra.ai/docs/examples/)

**For best practices:** → SKILL.md in this skill

**For API reference:** → reference.md links to official docs

**For patterns and guidance:** → This file shows how to apply examples correctly
