import { useOutletContext } from "react-router";
import { RootPage } from "@/pages/root/root";
import type { useEruda } from "./hooks/use-eruda";
import { PLAYGROUND_ROUTES } from "./playground-routes";

const links = PLAYGROUND_ROUTES.map(({ path, title }) => ({ path, title }));

export function Home() {
  const eruda = useOutletContext<ReturnType<typeof useEruda>>();
  return <RootPage links={links} eruda={eruda} />;
}
