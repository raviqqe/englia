import { sleep } from "@raviqqe/loscore/async";

const interactionDelay = 2000;

export const waitForInteraction = (): Promise<void> => sleep(interactionDelay);
