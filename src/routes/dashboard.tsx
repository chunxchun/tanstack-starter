import { useAuthenticate } from "@better-auth-ui/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Spinner } from "@/components/ui/spinner";
import { UserButton } from "@/components/user/user-button";

export const Route = createFileRoute("/dashboard")({
  component: RouteComponent,
});

function RouteComponent() {
  const { data: session } = useAuthenticate();

  if (!session) {
    return (
      <div className="flex justify-center my-auto">
        <Spinner color="current" />
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center my-auto">
      <h1 className="text-2xl">Hello, {session.user.email}</h1>
      <UserButton />
      <Link to="/auth/$path" params={{ path: "sign-out" }}>
        Sign Out
      </Link>
    </div>
  );
}
