import { auth } from "@test/authentication/server";
import { createFileRoute } from "@tanstack/react-router";

const Route = createFileRoute("/api/auth/$")({
  server: {
    handlers: {
      GET: ({ request }) => {
        return auth.handler(request);
      },
      POST: ({ request }) => {
        return auth.handler(request);
      },
    },
  },
});

export { Route };
