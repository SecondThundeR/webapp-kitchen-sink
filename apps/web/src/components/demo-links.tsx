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
      href: `${REPO}/${source.endsWith("/") ? "tree" : "blob"}/main/${source}`,
    },
    {
      label: "Telegram docs",
      href: `https://core.telegram.org/bots/webapps#${docs}`,
    },
  ];
  if (serverSource)
    links.push({
      label: "Server source",
      href: `${REPO}/blob/main/${serverSource}`,
    });

  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
      {links.map(({ label, href }) => (
        <a
          className="underline underline-offset-2"
          key={href}
          href={href}
          target="_blank"
          rel="noreferrer"
        >
          {label}
        </a>
      ))}
    </div>
  );
}
