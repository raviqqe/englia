import type { NextApiRequest, NextApiResponse } from "next";
import { initializeServerApplication } from "@/server";
import index from "../../../data/fuse/index.json";
import words from "../../../data/fuse/words.json";
import { IWordSuggestionService } from "@/infrastructure/word-suggestion-service";
import { FuseWordSuggestionService } from "@/infrastructure/fuse-word-suggestion-service";

const wordSuggestionService: IWordSuggestionService =
  new FuseWordSuggestionService(words, index);

// TODO Validate requests with Zod.
export default async (
  request: NextApiRequest,
  response: NextApiResponse<boolean>
): Promise<void> => {
  const { httpRequestAuthorizer, googlePlayPurchaseManager, userRepository } =
    await initializeServerApplication();

  const userId = await httpRequestAuthorizer.authorize(request.headers);
  const { token } = request.body as { token: string };
  const verified = await googlePlayPurchaseManager.verifySubscription(token);

  // TODO Remove an old linkedPurchaseToken if any.
  // TODO Is supporting subscription upgrade and downgrade flows necessary?
  // https://chromeos.dev/en/publish/play-billing-backend#verify-purchases-before-granting-entitlements
  if (verified) {
    await userRepository.set(userId, {
      googlePlayPurchaseToken: token,
      subscribed: true,
    });
  }

  response.json(verified);
};
