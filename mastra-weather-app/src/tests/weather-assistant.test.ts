import { describe, it, expect } from 'vitest';
import { weatherAssistant } from '../agents/weather-assistant.js';
import { getWeatherTool, getClothingRecommendationTool } from '../tools/weather.js';

describe('Weather Tools', () => {
  describe('getWeatherTool', () => {
    it('should return weather data for a city', async () => {
      const result = await getWeatherTool.execute({
        context: { city: 'London', units: 'celsius' },
        mastra: {} as any,
      });

      expect(result.success).toBe(true);
      expect(result.data).toBeDefined();
      expect(result.data?.city).toBe('London');
      expect(result.data?.temperature).toBeDefined();
      expect(result.data?.condition).toBeDefined();
    });

    it('should handle fahrenheit units', async () => {
      const result = await getWeatherTool.execute({
        context: { city: 'New York', units: 'fahrenheit' },
        mastra: {} as any,
      });

      expect(result.success).toBe(true);
      expect(result.data?.units).toBe('fahrenheit');
      expect(result.data?.temperature).toBeGreaterThan(50);
    });
  });

  describe('getClothingRecommendationTool', () => {
    it('should provide winter recommendations for cold weather', async () => {
      const result = await getClothingRecommendationTool.execute({
        context: { temperature: -5, condition: 'Snowy', units: 'celsius' },
        mastra: {} as any,
      });

      expect(result.success).toBe(true);
      expect(result.data?.recommendations).toBeDefined();
      expect(result.data?.recommendations.some((r: string) =>
        r.toLowerCase().includes('coat') || r.toLowerCase().includes('jacket')
      )).toBe(true);
    });

    it('should add rain gear for rainy conditions', async () => {
      const result = await getClothingRecommendationTool.execute({
        context: { temperature: 15, condition: 'Rainy', units: 'celsius' },
        mastra: {} as any,
      });

      expect(result.success).toBe(true);
      expect(result.data?.recommendations.some((r: string) =>
        r.toLowerCase().includes('umbrella') || r.toLowerCase().includes('rain')
      )).toBe(true);
    });

    it('should recommend light clothing for hot weather', async () => {
      const result = await getClothingRecommendationTool.execute({
        context: { temperature: 35, condition: 'Sunny', units: 'celsius' },
        mastra: {} as any,
      });

      expect(result.success).toBe(true);
      expect(result.data?.recommendations.some((r: string) =>
        r.toLowerCase().includes('light') || r.toLowerCase().includes('breathable')
      )).toBe(true);
    });
  });
});

describe('Weather Assistant Agent', () => {
  it('should have correct configuration', () => {
    expect(weatherAssistant.name).toBe('weather-assistant');
    expect(weatherAssistant.model.provider).toBe('ANTHROPIC');
  });

  it('should have required tools registered', () => {
    expect(weatherAssistant.tools).toHaveProperty('get-weather');
    expect(weatherAssistant.tools).toHaveProperty('get-clothing-recommendation');
  });
});
