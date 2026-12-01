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
    source: "apps/web/src/pages/handlers/components/serverless-call.tsx",
    serverSource: "apps/web/tgcloud/endpoints/ping.js",
    docs: "serverless",
    Component: ServerlessCall,
  },
  {
    name: "close",
    source: "apps/web/src/pages/handlers/components/close.tsx",
    Component: Close,
  },
  {
    name: "openTelegramLink",
    source: "apps/web/src/pages/handlers/components/open-telegram-link.tsx",
    Component: OpenTelegramLink,
  },
  {
    name: "openLink",
    source: "apps/web/src/pages/handlers/components/open-link.tsx",
    Component: OpenLink,
  },
  {
    name: "isClosingConfirmationEnabled",
    version: "6.2",
    source: "apps/web/src/pages/handlers/components/closing-confirmation.tsx",
    Component: ClosingConfirmation,
  },

  {
    name: "showPopup",
    version: "6.2",
    source: "apps/web/src/pages/handlers/components/show-popup/show-popup.tsx",
    Component: ShowPopup,
  },
  {
    name: "showConfirm",
    version: "6.2",
    source: "apps/web/src/pages/handlers/components/show-confirm.tsx",
    Component: ShowConfirm,
  },
  {
    name: "showAlert",
    version: "6.2",
    source: "apps/web/src/pages/handlers/components/show-alert.tsx",
    Component: ShowAlert,
  },
  {
    name: "showScanQrPopup",
    version: "6.4",
    source: "apps/web/src/pages/handlers/components/qr-popup.tsx",
    Component: QRPopup,
  },
  {
    name: "readTextFromClipboard",
    version: "6.4",
    source:
      "apps/web/src/pages/handlers/components/read-text-from-clipboard.tsx",
    Component: ReadTextFromClipboard,
  },
  {
    name: "switchInlineQuery",
    version: "6.7",
    source: "apps/web/src/pages/handlers/components/switch-inline-query.tsx",
    Component: SwitchInlineQuery,
  },
  {
    name: "requestContact",
    version: "6.9",
    source: "apps/web/src/pages/handlers/components/request-contact.tsx",
    Component: RequestContact,
  },
  {
    name: "requestWriteAccess",
    version: "6.9",
    source: "apps/web/src/pages/handlers/components/request-write-access.tsx",
    Component: RequestWriteAccess,
  },
  {
    name: "isVerticalSwipesEnabled",
    version: "7.7",
    source: "apps/web/src/pages/handlers/components/vertical-swipes.tsx",
    Component: VerticalSwipes,
  },
  {
    name: "shareToStory",
    version: "7.8",
    source: "apps/web/src/pages/handlers/components/share-to-story.tsx",
    Component: ShareToStory,
  },
  {
    name: "isFullscreen",
    version: "8.0",
    source: "apps/web/src/pages/handlers/components/fullscreen.tsx",
    Component: Fullscreen,
  },
  {
    name: "addToHomeScreen",
    version: "8.0",
    source: "apps/web/src/pages/handlers/components/add-to-home-screen.tsx",
    Component: AddToHomeScreen,
  },
  {
    name: "isOrientationLocked",
    version: "8.0",
    source: "apps/web/src/pages/handlers/components/orientation-locked.tsx",
    Component: OrientationLocked,
  },
  {
    name: "shareMessage",
    version: "8.0",
    source: "apps/web/src/pages/handlers/components/share-message.tsx",
    serverSource: "apps/web/tgcloud/endpoints/prepareInlineMessage.js",
    Component: ShareMessage,
  },
  {
    name: "setEmojiStatus",
    version: "8.0",
    source: "apps/web/src/pages/handlers/components/set-emoji-status.tsx",
    Component: SetEmojiStatus,
  },
  {
    name: "downloadFile",
    version: "8.0",
    source: "apps/web/src/pages/handlers/components/download-file.tsx",
    Component: DownloadFile,
  },
  {
    name: "hideKeyboard",
    version: "9.1",
    source: "apps/web/src/pages/handlers/components/hide-keyboard.tsx",
    Component: HideKeyboard,
  },
  {
    name: "requestChat",
    version: "9.6",
    source: "apps/web/src/pages/handlers/components/request-chat.tsx",
    serverSource: "apps/web/tgcloud/endpoints/prepareKeyboardButton.js",
    Component: RequestChat,
  },
];
