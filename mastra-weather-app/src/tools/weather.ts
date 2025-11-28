import { z } from 'zod';
import type { ToolApi } from '@mastra/core';

export const getWeatherTool: ToolApi = {
  id: 'get-weather',
  description: 'Get current weather information for a city. Returns temperature, conditions, and humidity.',
  inputSchema: z.object({
    city: z.string().describe('The city name to get weather for'),
    units: z.enum(['celsius', 'fahrenheit']).optional().default('celsius').describe('Temperature units'),
  }),
  execute: async ({ context }) => {
    const { city, units } = context;

    try {
      console.log(`[get-weather] Fetching weather for ${city} in ${units}`);

      // Simulated weather data (in real app, call weather API like OpenWeather)
      const weatherData = {
        city,
        temperature: units === 'celsius' ? 22 : 72,
        condition: 'Partly Cloudy',
        humidity: 65,
        units,
        timestamp: new Date().toISOString(),
      };

      console.log(`[get-weather] Successfully retrieved weather for ${city}`);

      return {
        success: true,
        data: weatherData,
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      console.error('[get-weather] Failed to fetch weather', { city, error: errorMessage });

      return {
        success: false,
        error: `Failed to fetch weather for ${city}: ${errorMessage}`,
      };
    }
  },
};

export const getClothingRecommendationTool: ToolApi = {
  id: 'get-clothing-recommendation',
  description: 'Get clothing recommendations based on temperature and weather conditions.',
  inputSchema: z.object({
    temperature: z.number().describe('Temperature value'),
    condition: z.string().describe('Weather condition (e.g., sunny, rainy, cloudy)'),
    units: z.enum(['celsius', 'fahrenheit']).optional().default('celsius'),
  }),
  execute: async ({ context }) => {
    const { temperature, condition, units } = context;

    try {
      console.log(`[clothing-recommendation] Getting recommendation for ${temperature}°${units === 'celsius' ? 'C' : 'F'}, ${condition}`);

      const tempInCelsius = units === 'fahrenheit' ? (temperature - 32) * 5/9 : temperature;

      let recommendations: string[] = [];

      if (tempInCelsius < 0) {
        recommendations.push('Heavy winter coat', 'Warm gloves', 'Scarf and hat');
      } else if (tempInCelsius < 10) {
        recommendations.push('Jacket or coat', 'Long pants', 'Closed-toe shoes');
      } else if (tempInCelsius < 20) {
        recommendations.push('Light jacket or sweater', 'Long pants or jeans');
      } else if (tempInCelsius < 30) {
        recommendations.push('T-shirt or light top', 'Shorts or light pants');
      } else {
        recommendations.push('Light, breathable clothing', 'Shorts', 'Sunglasses and sunscreen');
      }

      if (condition.toLowerCase().includes('rain')) {
        recommendations.push('Umbrella or raincoat', 'Waterproof shoes');
      }

      if (condition.toLowerCase().includes('sunny')) {
        recommendations.push('Sunglasses', 'Hat for sun protection');
      }

      console.log(`[clothing-recommendation] Generated ${recommendations.length} recommendations`);

      return {
        success: true,
        data: {
          recommendations,
          temperature,
          condition,
          units,
        },
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      console.error('[clothing-recommendation] Failed to generate recommendations', { error: errorMessage });

      return {
        success: false,
        error: `Failed to generate recommendations: ${errorMessage}`,
      };
    }
  },
};
