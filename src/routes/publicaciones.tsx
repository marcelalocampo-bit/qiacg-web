import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/publicaciones")({
  component: PublicacionesLayout,
});

function PublicacionesLayout() {
  return <Outlet />;
}
