import { sleep } from "@raviqqe/hidash/promise";

const interactionDelay = 2000;

export const waitForInteraction = (): Promise<void> => sleep(interactionDelay);
