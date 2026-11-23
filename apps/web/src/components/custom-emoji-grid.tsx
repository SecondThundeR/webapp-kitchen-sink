import { useQuery } from "@tanstack/react-query";
import { lazy, Suspense, useEffect, useState } from "react";
import { API_BASE_URL, authedFetch } from "@/lib/api";
import { Button } from "./ui/button";

type Emoji = {
  id: string;
  is_video: boolean;
  is_animated: boolean;
  file_path: string;
};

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

const fetchEmojiBlob = async (filePath: string) => {
  const res = await authedFetch(
    `${API_BASE_URL}/api/v1/emojis/file?path=${encodeURIComponent(filePath)}`,
  );

  if (!res.ok) return null;

  return res.blob();
};

function useEmojiObjectUrl(filePath: string) {
  const { data: blob } = useQuery({
    queryKey: ["emojiFile", filePath],
    queryFn: () => fetchEmojiBlob(filePath),
    staleTime: Infinity,
    gcTime: Infinity,
  });

  const [url, setUrl] = useState<string>();

  useEffect(() => {
    if (!blob) return;

    const objectUrl = URL.createObjectURL(blob);
    setUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
      setUrl(undefined);
    };
  }, [blob]);

  return url;
}

interface EmojiButtonProps {
  emoji: Emoji;
  isActive: boolean;
  onClick: () => void;
}

const EmojiButton = ({ emoji, isActive, onClick }: EmojiButtonProps) => {
  const emojiUrl = useEmojiObjectUrl(emoji.file_path);

  return (
    <Button onClick={onClick} variant={isActive ? "default" : "ghost"}>
      {emojiUrl ? (
        emoji.is_video ? (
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
        )
      ) : (
        <span style={{ width: 24, height: 24, display: "inline-block" }} />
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
