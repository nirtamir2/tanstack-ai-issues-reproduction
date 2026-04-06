import sse1 from "./sse-1?raw";

function parseSseFrames(rawFixture: string): Array<string> {
  return rawFixture
    .trim()
    .split(/\r?\n\r?\n/)
    .map((frame) => frame.trim())
    .filter((frame) => frame.length > 0 && frame.startsWith("data: "));
}

const workVersionChatSseFrames = parseSseFrames(sse1);

export const defaultChatSseFrames =
  workVersionChatSseFrames;
