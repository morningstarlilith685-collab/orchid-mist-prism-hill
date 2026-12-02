import { createFileRoute } from "@tanstack/react-router";
import { Play } from "@/story/Play";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <Play />;
}