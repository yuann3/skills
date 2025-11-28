import { Agent } from '@mastra/core';
import { getWeatherTool, getClothingRecommendationTool } from '../tools/weather.js';

export const weatherAssistant = new Agent({
  name: 'weather-assistant',
  instructions: `You are a helpful weather assistant that provides weather information and clothing recommendations.

Your capabilities:
- Get current weather for any city
- Provide clothing recommendations based on weather conditions
- Suggest activities appropriate for the weather

When helping users:
1. Always fetch weather data first using the get-weather tool
2. Provide clear, friendly responses about weather conditions
3. Offer practical clothing advice using the get-clothing-recommendation tool
4. Be conversational and helpful

If asked about weather, use the tools to get real data rather than guessing.`,

  model: {
    provider: 'ANTHROPIC',
    name: 'claude-sonnet-4-5',
    toolChoice: 'auto',
  },

  tools: {
    'get-weather': getWeatherTool,
    'get-clothing-recommendation': getClothingRecommendationTool,
  },
});
