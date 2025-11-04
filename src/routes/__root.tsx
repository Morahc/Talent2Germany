import { Outlet, createRootRouteWithContext } from "@tanstack/react-router";

import Header from "../components/Header";


import type { QueryClient } from "@tanstack/react-query";

interface MyRouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  component: () => (
    <>
      <div className="grid grid-rows-[80px_1fr] h-screen gap-8">
        <Header />
        <div className="overflow-auto pb-4">
          <Outlet />
        </div>
      </div>
      {/* <TanStackDevtools
        config={{
          position: "bottom-right",
        }}
        plugins={[
          {
            name: "Tanstack Router",
            render: <TanStackRouterDevtoolsPanel />,
          },
          TanStackQueryDevtools,
        ]}
      /> */}
    </>
  ),
});
