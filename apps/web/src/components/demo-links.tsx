import { BookOpenIcon, CodeXmlIcon, ServerIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const REPO = "https://github.com/SecondThundeR/webapp-kitchen-sink";

interface DemoLinksProps {
  source: string;
  docs: string;
  serverSource?: string;
}

export function DemoLinks({ source, docs, serverSource }: DemoLinksProps) {
  const links = [
    {
      label: "View source",
      icon: CodeXmlIcon,
      href: `${REPO}/${source.endsWith("/") ? "tree" : "blob"}/main/${source}`,
    },
  ];
  if (serverSource) {
    links.push({
      label: "Server source",
      icon: ServerIcon,
      href: `${REPO}/blob/main/${serverSource}`,
    });
  }
  links.push({
    label: "Telegram docs",
    icon: BookOpenIcon,
    href: `https://core.telegram.org/bots/webapps#${docs}`,
  });

  return (
    <ul
      aria-label="Demo references"
      className="flex w-fit max-w-full flex-wrap gap-1 rounded-xl border border-border bg-muted/30 p-1"
    >
      {links.map(({ label, href, icon: Icon }) => (
        <li key={href}>
          <a
            className={buttonVariants({
              variant: "ghost",
              size: "sm",
              className:
                "min-h-9 text-muted-foreground hover:text-foreground pointer-coarse:min-h-11",
            })}
            href={href}
            target="_blank"
            rel="noreferrer"
          >
            <Icon aria-hidden="true" data-icon="inline-start" />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
