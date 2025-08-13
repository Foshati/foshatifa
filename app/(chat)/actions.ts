'use server';

import { generateText, type UIMessage } from 'ai';
import { cookies } from 'next/headers';
import {
  deleteMessagesByChatIdAfterTimestamp,
  getMessageById,
  updateChatVisiblityById,
} from '@/lib/db/queries';
import type { VisibilityType } from '@/components/visibility-selector';
import { myProvider } from '@/lib/ai/providers';

export async function saveChatModelAsCookie(model: string) {
  const cookieStore = await cookies();
  cookieStore.set('chat-model', model);
}

export async function generateTitleFromUserMessage({
  message,
}: {
  message: UIMessage;
}) {
  const messageText = message.parts && Array.isArray(message.parts)
    ? message.parts
        .filter(part => part.type === 'text')
        .map(part => part.text)
        .join(' ')
    : 'New Chat';

  try {
    const response = await fetch('https://ai.liara.ir/api/v1/6868084b50c818d74534414e/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.LIARA_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'Generate a short title based on the user message. Keep it under 80 characters and don\'t use quotes or colons.'
          },
          {
            role: 'user',
            content: messageText,
          },
        ],
        stream: false,
      }),
    });

    if (!response.ok) {
      return 'New Chat';
    }

    const data = await response.json();
    return data.choices[0].message.content || 'New Chat';
  } catch (error) {
    console.error('Title generation error:', error);
    return 'New Chat';
  }
}

export async function deleteTrailingMessages({ id }: { id: string }) {
  const [message] = await getMessageById({ id });

  await deleteMessagesByChatIdAfterTimestamp({
    chatId: message.chatId,
    timestamp: message.createdAt,
  });
}

export async function updateChatVisibility({
  chatId,
  visibility,
}: {
  chatId: string;
  visibility: VisibilityType;
}) {
  await updateChatVisiblityById({ chatId, visibility });
}
