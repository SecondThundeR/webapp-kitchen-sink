import { BookOpenIcon, CodeXmlIcon, ServerIcon } from "lucide-react";
import { createContext, type ReactNode } from "react";
import { cn } from "@/shared/lib/utils";

const REPO = "https://github.com/SecondThundeR/webapp-kitchen-sink";

export const demoPillTargetClassName =
  "group/pill inline-flex items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring pointer-coarse:min-h-11";

export const demoPillClassName =
  "inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 font-medium text-muted-foreground transition-colors group-hover/pill:bg-muted group-hover/pill:text-foreground";

interface DemoLinksProps {
  source: string;
  docs: string;
  serverSource?: string;
}

export const DemoLinksContext = createContext<DemoLinksProps | null>(null);

export function DemoLinks({
  source,
  docs,
  serverSource,
  compact = false,
  action,
}: DemoLinksProps & { compact?: boolean; action?: ReactNode }) {
  const links = [
    {
      label: "Source",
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
    label: "Docs",
    icon: BookOpenIcon,
    href: `https://core.telegram.org/bots/webapps#${docs}`,
  });

  return (
    <ul
      aria-label={action ? "Demo links and controls" : "Demo references"}
      className={
        compact
          ? "mt-1 flex max-w-full flex-wrap gap-1 pointer-coarse:mt-0"
          : "mt-1 mb-1 flex max-w-full flex-wrap gap-2 pointer-coarse:mt-0"
      }
    >
      {links.map(({ label, href, icon: Icon }) => (
        <li key={href}>
          <a
            className={demoPillTargetClassName}
            href={href}
            target="_blank"
            rel="noreferrer"
          >
            <span
              className={cn(
                demoPillClassName,
                compact ? "px-2 py-0.5 text-[11px]" : "px-3 py-1.5 text-xs",
              )}
            >
              <Icon aria-hidden="true" size={14} />
              {label}
            </span>
          </a>
        </li>
      ))}
      {action ? <li>{action}</li> : null}
    </ul>
  );
}
