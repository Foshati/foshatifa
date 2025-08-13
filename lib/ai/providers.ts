import { customProvider } from 'ai';
import { createOpenAI } from '@ai-sdk/openai';
import {
  artifactModel,
  chatModel,
  reasoningModel,
  titleModel,
} from './models.test';
import { isTestEnvironment } from '../constants';

const liaraOpenAI = createOpenAI({
  apiKey: process.env.LIARA_API_KEY,
  baseURL: 'https://ai.liara.ir/api/v1/6868084b50c818d74534414e',
  fetch: async (url, options) => {
    // Fix URL: /responses -> /chat/completions
    const fixedUrl = url.toString().replace('/responses', '/chat/completions');

    // Fix request body format for Liara
    if (options?.body) {
      const body = JSON.parse(options.body as string);

      // Convert AI SDK format to OpenAI format
      const fixedBody = body.input
        ? { ...body, messages: body.input, input: undefined }
        : body;

      // Use correct model name
      fixedBody.model = 'openai/gpt-4o-mini:online';

      options.body = JSON.stringify(fixedBody);
    }

    return fetch(fixedUrl, options);
  },
});

export const myProvider = isTestEnvironment
  ? customProvider({
      languageModels: {
        'chat-model': chatModel,
        'chat-model-reasoning': reasoningModel,
        'title-model': titleModel,
        'artifact-model': artifactModel,
      },
    })
  : customProvider({
      languageModels: {
        'chat-model': liaraOpenAI('gpt-4o-mini'),
        'chat-model-reasoning': liaraOpenAI('gpt-4o-mini'),
        'title-model': liaraOpenAI('gpt-4o-mini'),
        'artifact-model': liaraOpenAI('gpt-4o-mini'),
      },
    });
