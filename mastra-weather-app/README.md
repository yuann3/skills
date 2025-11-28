# Mastra Weather Assistant

A simple Mastra application demonstrating agent creation, tool integration, and observability.

## Features

- **Weather Assistant Agent**: Provides weather information and clothing recommendations
- **Type-safe Tools**: Weather lookup and clothing recommendation tools with Zod validation
- **Error Handling**: Comprehensive error handling and logging
- **Testing**: Unit tests for tools and agent configuration

## Project Structure

```
mastra-weather-app/
├── src/
│   ├── agents/
│   │   └── weather-assistant.ts   # Main weather assistant agent
│   ├── tools/
│   │   └── weather.ts             # Weather and clothing recommendation tools
│   ├── tests/
│   │   └── weather-assistant.test.ts  # Unit tests
│   └── index.ts                   # Demo application
├── package.json
├── tsconfig.json
└── README.md
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY
```

3. Run the demo:
```bash
npm run dev
```

4. Run tests:
```bash
npm test
```

## What This Demonstrates

### Agent Best Practices
- Clear, specific instructions
- Descriptive agent name
- Appropriate model selection (Claude Sonnet 4.5)
- Explicit tool registration

### Tool Best Practices
- Descriptive tool IDs
- Clear descriptions for LLM understanding
- Zod schema validation for type safety
- Comprehensive error handling
- Logging for observability

### Code Quality
- TypeScript for type safety
- Error handling at all levels
- Console logging for debugging
- Unit tests for critical functionality

## Example Usage

The demo (`src/index.ts`) shows three scenarios:

1. **Simple weather query**: Basic weather lookup
2. **Weather with recommendations**: Weather + clothing advice
3. **Multi-turn conversation**: Contextual follow-up questions

## Extending This Application

To add new capabilities:

1. **Create a new tool** in `src/tools/`
2. **Register the tool** with the agent in `src/agents/weather-assistant.ts`
3. **Add tests** in `src/tests/`
4. **Update agent instructions** if needed

## Real-World Integration

To integrate with a real weather API (e.g., OpenWeather):

1. Add API key to `.env`
2. Update `getWeatherTool` to call the actual API
3. Add rate limiting and caching
4. Handle API errors gracefully

## License

MIT
