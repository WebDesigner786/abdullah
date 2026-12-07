/** Window event that opens the Mini Abdullah chat, optionally with a suggested question in the input. */
export const OPEN_CHAT_EVENT = 'mini-abdullah:open';

export interface OpenChatDetail {
  question?: string;
}

export const openMiniAbdullahChat = (detail: OpenChatDetail = {}) =>
  window.dispatchEvent(new CustomEvent<OpenChatDetail>(OPEN_CHAT_EVENT, { detail }));
