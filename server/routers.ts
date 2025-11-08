import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { ENV } from "./_core/env";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  chat: router({
    ask: publicProcedure
      .input(z.object({ question: z.string().min(1) }))
      .mutation(async ({ input }) => {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
          throw new Error("GEMINI_API_KEY is not configured");
        }

        const client = new GoogleGenerativeAI(apiKey);
        const model = client.getGenerativeModel({ model: "gemini-2.5-flash" });

        // Pallet specification knowledge base
        const palletKnowledge = `
You are a helpful assistant for pallet specification queries. Here is the pallet specification information:

Pallet Specification:
- Camera Mount Height: 4.0 metres
- Camera Distance: 6.0 metres
- Camera Angle: Primary (0°, 0°), Secondary (0°, 36°)
- Firmware Version: 1.3.1
- SDK Versions: Camera 1.10.18, Pallet V2.1.0
- Frame Rate: 25 FPS (Preview & Calibration)
- Measurement Capabilities:
  - Min Size: 24 x 24 x 10 cm
  - Max Size: 390 x 380 x 340 cm
  - Min Pallet Height: 10 cm
  - Supported Weighing Scale: 100 x 100 cm minimum
  - Accuracy: L/B ±2 cm, Height ±1 cm
  - Measurement Time: 4 ±1 seconds

Use this information to answer questions about pallet specifications. For general questions not related to pallet specifications, provide helpful information based on your general knowledge.
`;

        const prompt = `${palletKnowledge}\n\nUser question: ${input.question}`;

        const result = await model.generateContent(prompt);
        const response = result.response;
        const answer = response.text();

        return { answer };
      }),
  }),
});

export type AppRouter = typeof appRouter;
