import { createFileRoute, Link } from "@tanstack/react-router";
import { getNotes } from "#/features/note/service";

export const Route = createFileRoute("/profile")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <div>Hello "/profile"!</div>
      <Link to="/">Go to Home</Link>
    </div>
  );
}
