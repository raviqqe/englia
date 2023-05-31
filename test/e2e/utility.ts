import { sleep } from "@raviqqe/hidash/promise";

const interactionDelay = 1000;

export const waitForInteraction = (): Promise<void> => sleep(interactionDelay);
