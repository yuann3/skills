# Mastra Reference

Official documentation links and quick reference for Mastra framework.

## Official Documentation

The complete and up-to-date Mastra documentation is available at:
**https://mastra.ai/docs/**

## Quick Links by Topic

### Core Concepts

- **Agents** - https://mastra.ai/docs/agents/
  - Creating agents
  - Configuring models
  - Agent instructions
  - Agent methods (generate, stream)

- **Tools** - https://mastra.ai/docs/tools/
  - Tool structure and API
  - Input/output schemas
  - Tool execution
  - Registering tools with agents

- **Workflows** - https://mastra.ai/docs/workflows/
  - Workflow creation
  - Sequential and parallel steps
  - Workflow hooks
  - Execution and triggers

- **Memory** - https://mastra.ai/docs/memory/
  - Memory types
  - Configuration options
  - Token management
  - Persistence

### Integrations

- **Integrations Overview** - https://mastra.ai/docs/integrations/
  - Available integrations
  - Using integration tools
  - Custom integrations
  - Authentication

### Advanced Topics

- **API Reference** - https://mastra.ai/docs/api/
  - Complete API documentation
  - Type definitions
  - Method signatures

- **Examples** - https://mastra.ai/docs/examples/
  - Official example projects
  - Common patterns
  - Best practices

## When to Check Official Docs

**Always check the official documentation for:**

1. **Latest API changes** - The official docs are always current
2. **Complete parameter lists** - Full API specifications
3. **Type definitions** - TypeScript types and interfaces
4. **Configuration options** - All available settings
5. **New features** - Recently added capabilities
6. **Integrations** - Available integrations and how to use them
7. **Migration guides** - When upgrading versions

## Quick Reference Patterns

For quick reference without leaving your workflow, here are common patterns:

### Agent Creation Pattern

```typescript
import { Agent } from '@mastra/core';

const agent = new Agent({
  name: string,
  instructions: string,
  model: {
    provider: 'ANTHROPIC' | 'OPENAI' | 'GROQ',
    name: string,
    toolChoice?: 'auto' | 'required' | 'none',
  },
  tools?: { /* ... */ },
  memory?: { /* ... */ },
});
```

📚 **Full details:** https://mastra.ai/docs/agents/

### Tool Creation Pattern

```typescript
const tool = {
  id: string,
  description: string,
  inputSchema: ZodSchema,
  execute: async ({ context, mastra }) => {
    // Implementation
    return result;
  },
};
```

📚 **Full details:** https://mastra.ai/docs/tools/

### Workflow Pattern

```typescript
import { Workflow } from '@mastra/core';

const workflow = new Workflow({
  name: string,
  triggerSchema: ZodSchema,
});

workflow
  .step({ id: string, execute: async () => {} })
  .then({ id: string, execute: async () => {} })
  .commit();
```

📚 **Full details:** https://mastra.ai/docs/workflows/

## Common Documentation Lookups

| Need to... | Check Documentation |
|------------|-------------------|
| Create an agent | https://mastra.ai/docs/agents/ |
| Build a tool | https://mastra.ai/docs/tools/ |
| Set up workflows | https://mastra.ai/docs/workflows/ |
| Configure memory | https://mastra.ai/docs/memory/ |
| Use integrations | https://mastra.ai/docs/integrations/ |
| Find examples | https://mastra.ai/docs/examples/ |
| Check API reference | https://mastra.ai/docs/api/ |

## Development Workflow

1. **Planning phase**: Review relevant docs pages
2. **Implementation**: Refer to examples.md for patterns
3. **Configuration**: Check official docs for all options
4. **Troubleshooting**: Search official docs and examples

## Why Use Official Docs

✅ **Always up-to-date** with latest framework changes
✅ **Complete information** - all parameters and options
✅ **Maintained by Mastra team** - authoritative source
✅ **Version-specific** - matches your Mastra version

## This Skill's Value

While official docs provide complete API reference, this skill provides:

- **Best practices** - How to use the APIs effectively
- **Patterns** - Common solutions to recurring problems
- **Examples** - Real-world implementations (see examples.md)
- **Workflow guidance** - When and how to use features
- **Quality checks** - Red flags and common mistakes

## Quick Tips

💡 **Bookmark these pages** for frequent reference:
- https://mastra.ai/docs/agents/
- https://mastra.ai/docs/tools/
- https://mastra.ai/docs/workflows/

💡 **When stuck:**
1. Check official docs for API details
2. Check examples.md for implementation patterns
3. Check SKILL.md for best practices and red flags

💡 **Keep docs open** while developing Mastra projects

## Version Compatibility

Always verify you're checking documentation for your Mastra version:
- Check your `package.json` for installed Mastra version
- Official docs typically show version-specific information
- API may change between versions

## Additional Resources

- **GitHub Repository**: https://github.com/mastra-ai/mastra
- **Community/Discord**: Check https://mastra.ai for community links
- **Changelog**: Track updates and breaking changes
