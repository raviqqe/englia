import { isAndroid, isEdge, isFirefox, isIOS } from "react-device-detect";

export const isPopupAvailable = (): boolean =>
  isEdge || isIOS || (isAndroid && isFirefox);
