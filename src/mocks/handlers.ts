import { HttpResponse, http } from "msw";
import { defaultChatSseFrames } from "./chatSseFixtures";

const EVENT_DELAY_MS = 500;

async function delay(ms: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export const handlers = [
  http.post("/api/tanchat", async () => {
    const encoder = new TextEncoder();

    const stream = new ReadableStream({
      async start(controller) {
        for (const frame of defaultChatSseFrames) {
          controller.enqueue(encoder.encode(`${frame}\n\n`));
          await delay(EVENT_DELAY_MS);
        }

        controller.close();
      },
    });

    return new HttpResponse(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  }),
];
