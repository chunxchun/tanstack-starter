import { CreateOrganizationForm } from "#/forms/createOrganizationForm";
import { createFileRoute } from "@tanstack/react-router";
// import { useAuthenticate } from "@better-auth-ui/react";
import { authClient } from "#/lib/auth-client";
// import type { User } from "node_modules/better-auth/dist/types/models.d.mts";
import type { User } from "better-auth";

export const Route = createFileRoute("/organization")({
  component: RouteComponent,
});

function RouteComponent() {
  const { data: session } = authClient.useSession();

  return (
    <div>
      <h1>Hello "/organization"!</h1>
      <CreateOrganizationForm user={session?.user as User | null} />
    </div>
  );
}
