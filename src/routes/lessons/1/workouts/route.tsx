import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/lessons/1/workouts')({
  component: RouteComponent,
})
// Layouts are called routes in TanStack Router. They are just like a normal route, but they have children. You can think of them as a "layout" route that wraps around other routes.
function RouteComponent() {
  return <div>
    {/* Outlet is a special component that renders the child route's component. In this case, it will render the component for the /lessons/1/workouts/$id route when the URL matches that route. */}
    <Outlet />
  </div>
}
