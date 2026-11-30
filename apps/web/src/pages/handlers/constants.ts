import { AddToHomeScreen } from "./components/add-to-home-screen";
import { Close } from "./components/close";
import { ClosingConfirmation } from "./components/closing-confirmation";
import { DownloadFile } from "./components/download-file";
import { Fullscreen } from "./components/fullscreen";
import { HideKeyboard } from "./components/hide-keyboard";
import { OpenLink } from "./components/open-link";
import { OpenTelegramLink } from "./components/open-telegram-link";
import { OrientationLocked } from "./components/orientation-locked";
import { QRPopup } from "./components/qr-popup";
import { ReadTextFromClipboard } from "./components/read-text-from-clipboard";
import { RequestChat } from "./components/request-chat";
import { RequestContact } from "./components/request-contact";
import { RequestWriteAccess } from "./components/request-write-access";
import { ServerlessCall } from "./components/serverless-call";
import { SetEmojiStatus } from "./components/set-emoji-status";
import { ShareMessage } from "./components/share-message";
import { ShareToStory } from "./components/share-to-story";
import { ShowAlert } from "./components/show-alert";
import { ShowConfirm } from "./components/show-confirm";
import { ShowPopup } from "./components/show-popup/show-popup";
import { SwitchInlineQuery } from "./components/switch-inline-query";
import { VerticalSwipes } from "./components/vertical-swipes";

export const HANDLERS_MAPPING = [
  {
    name: "Serverless.call",
    Component: ServerlessCall,
  },
  {
    name: "close",
    Component: Close,
  },
  {
    name: "openTelegramLink",
    Component: OpenTelegramLink,
  },
  {
    name: "openLink",
    Component: OpenLink,
  },
  {
    name: "isClosingConfirmationEnabled",
    version: "6.2",
    Component: ClosingConfirmation,
  },

  {
    name: "showPopup",
    version: "6.2",
    Component: ShowPopup,
  },
  {
    name: "showConfirm",
    version: "6.2",
    Component: ShowConfirm,
  },
  {
    name: "showAlert",
    version: "6.2",
    Component: ShowAlert,
  },
  {
    name: "showScanQrPopup",
    version: "6.4",
    Component: QRPopup,
  },
  {
    name: "readTextFromClipboard",
    version: "6.4",
    Component: ReadTextFromClipboard,
  },
  {
    name: "switchInlineQuery",
    version: "6.7",
    Component: SwitchInlineQuery,
  },
  {
    name: "requestContact",
    version: "6.9",
    Component: RequestContact,
  },
  {
    name: "requestWriteAccess",
    version: "6.9",
    Component: RequestWriteAccess,
  },
  {
    name: "isVerticalSwipesEnabled",
    version: "7.7",
    Component: VerticalSwipes,
  },
  {
    name: "shareToStory",
    version: "7.8",
    Component: ShareToStory,
  },
  {
    name: "isFullscreen",
    version: "8.0",
    Component: Fullscreen,
  },
  {
    name: "addToHomeScreen",
    version: "8.0",
    Component: AddToHomeScreen,
  },
  {
    name: "isOrientationLocked",
    version: "8.0",
    Component: OrientationLocked,
  },
  {
    name: "shareMessage",
    version: "8.0",
    Component: ShareMessage,
  },
  {
    name: "setEmojiStatus",
    version: "8.0",
    Component: SetEmojiStatus,
  },
  {
    name: "downloadFile",
    version: "8.0",
    Component: DownloadFile,
  },
  {
    name: "hideKeyboard",
    version: "9.1",
    Component: HideKeyboard,
  },
  {
    name: "requestChat",
    version: "9.6",
    Component: RequestChat,
  },
];
