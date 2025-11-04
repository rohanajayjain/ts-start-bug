import { createFileRoute } from "@tanstack/react-router";
import { auth } from "../lib/auth";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return "Hello";
}
