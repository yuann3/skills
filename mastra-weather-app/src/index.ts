import { weatherAssistant } from './agents/weather-assistant.js';

async function main() {
  console.log('=== Mastra Weather Assistant Demo ===\n');

  // Example 1: Simple weather query
  console.log('Example 1: Simple weather query');
  console.log('User: What\'s the weather like in Paris?\n');

  const response1 = await weatherAssistant.generate([
    {
      role: 'user',
      content: "What's the weather like in Paris?",
    },
  ]);

  console.log(`Assistant: ${response1.text}\n`);
  console.log('---\n');

  // Example 2: Weather with clothing recommendation
  console.log('Example 2: Weather with clothing recommendation');
  console.log('User: I\'m visiting Tokyo tomorrow. What should I wear?\n');

  const response2 = await weatherAssistant.generate([
    {
      role: 'user',
      content: "I'm visiting Tokyo tomorrow. What should I wear?",
    },
  ]);

  console.log(`Assistant: ${response2.text}\n`);
  console.log('---\n');

  // Example 3: Multi-turn conversation
  console.log('Example 3: Multi-turn conversation');

  const messages = [
    {
      role: 'user' as const,
      content: 'How is the weather in New York?',
    },
  ];

  const response3 = await weatherAssistant.generate(messages);
  console.log(`User: ${messages[0].content}`);
  console.log(`Assistant: ${response3.text}\n`);

  messages.push({
    role: 'assistant' as const,
    content: response3.text || '',
  });

  messages.push({
    role: 'user' as const,
    content: 'Is it good weather for a picnic?',
  });

  const response4 = await weatherAssistant.generate(messages);
  console.log(`User: ${messages[2].content}`);
  console.log(`Assistant: ${response4.text}\n`);

  console.log('=== Demo Complete ===');
}

main().catch((error) => {
  console.error('Error running demo:', error);
  process.exit(1);
});
