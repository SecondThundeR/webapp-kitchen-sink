import { lazy, Suspense } from "react";
import { Button } from "@/shared/ui/button";
import type { Emoji } from "./types";

interface CustomEmojiGridProps {
  emojis: Emoji[];
  currentEmojiId?: string;
  onClick: (id: string) => void;
}

const DotLottieReact = lazy(() =>
  import("@lottiefiles/dotlottie-react").then(({ DotLottieReact }) => ({
    default: DotLottieReact,
  })),
);

interface EmojiButtonProps {
  emoji: Emoji;
  isActive: boolean;
  onClick: () => void;
}

const EmojiButton = ({ emoji, isActive, onClick }: EmojiButtonProps) => {
  const emojiUrl = emoji.file_path;

  return (
    <Button
      type="button"
      onClick={onClick}
      variant={isActive ? "default" : "ghost"}
    >
      {emoji.is_video ? (
        <video
          src={emojiUrl}
          autoPlay
          loop
          muted
          playsInline
          style={{ width: 24, height: 24 }}
        />
      ) : emoji.is_animated ? (
        <Suspense fallback="⌛">
          <DotLottieReact
            src={emojiUrl}
            autoplay
            loop
            style={{ height: 24, width: 24 }}
          />
        </Suspense>
      ) : (
        <img src={emojiUrl} alt="emoji" style={{ width: 24, height: 24 }} />
      )}
    </Button>
  );
};

export const CustomEmojiGrid = ({
  emojis,
  currentEmojiId,
  onClick,
}: CustomEmojiGridProps) => {
  return (
    <div className="grid grid-cols-5 gap-4">
      {emojis.map((emoji) => (
        <EmojiButton
          key={emoji.id}
          emoji={emoji}
          isActive={emoji.id === currentEmojiId}
          onClick={() => onClick(emoji.id)}
        />
      ))}
    </div>
  );
};
