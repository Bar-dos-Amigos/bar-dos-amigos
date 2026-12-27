import type { QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, Outlet } from "@tanstack/react-router";
import { AdsenseScript } from "@/components/ads/adsense-script";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

interface MyRouterContext {
	queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
	component: () => (
		<>
			<AdsenseScript />
			<Header />
			<main className="w-full flex-1">
				<Outlet />
			</main>
			<Footer />
			{/* {process.env.NODE_ENV === "development" && (
				<TanStackDevtools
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
				/>
			)} */}
		</>
	),
});
