import type { ChatModel } from './models';

interface Entitlements {
  maxMessagesPerDay: number;
  availableChatModelIds: Array<ChatModel['id']>;
}

export const defaultEntitlements: Entitlements = {
  /*
   * For authenticated users
   */
  maxMessagesPerDay: 100,
  availableChatModelIds: ['chat-model', 'chat-model-reasoning'],

  /*
   * TODO: For users with a paid membership
   */
};
