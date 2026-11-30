import { BookOpenIcon, CodeXmlIcon, ServerIcon } from "lucide-react";

const REPO = "https://github.com/SecondThundeR/webapp-kitchen-sink";

interface DemoLinksProps {
  source: string;
  docs: string;
  serverSource?: string;
}

export function DemoLinks({ source, docs, serverSource }: DemoLinksProps) {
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
      aria-label="Demo references"
      className="mt-1 mb-1 flex max-w-full flex-wrap gap-2 pointer-coarse:mt-0"
    >
      {links.map(({ label, href, icon: Icon }) => (
        <li key={href}>
          <a
            className="inline-flex items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring pointer-coarse:min-h-11"
            href={href}
            target="_blank"
            rel="noreferrer"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
              <Icon aria-hidden="true" size={14} />
              {label}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
