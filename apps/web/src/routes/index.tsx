import { createFileRoute } from "@tanstack/react-router";
import { authClient } from "@test/authentication/client";

export const Route = createFileRoute("/")({
  beforeLoad: async ({ context }) => {
    const { data, error } = await context.queryClient.fetchQuery({
      queryKey: ["sessionData"],
      queryFn: async ({ signal }) =>
        authClient.getSession({ fetchOptions: { signal } }),
    });
    if (error || !data) {
      return { user: null };
    }
    return { user: data.user };
  },
  component: Home,
});

function Home() {
  // We destructure 'user' from the route's context.
  // It will be the user object or null, based on what beforeLoad returned.
  const { user } = Route.useRouteContext();

  return (
    <div style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>Hello!</h1>
      <p>
        This page fetches the current user's session on the server inside{" "}
        <strong>beforeLoad</strong>.
      </p>
      <h2>Session Status:</h2>
      {user ? (
        <div>
          {/* Assumes the user object has a 'name' property */}
          <p>Welcome, {user.name || "User"}!</p>
          <pre
            style={{
              background: "#f4f4f4",
              padding: "1rem",
              borderRadius: "0.5rem",
            }}
          >
            {JSON.stringify(user, null, 2)}
          </pre>
        </div>
      ) : (
        <p>You are not logged in.</p>
      )}
    </div>
  );
}
