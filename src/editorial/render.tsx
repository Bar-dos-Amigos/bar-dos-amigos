import { renderToString } from "react-dom/server";
import { EditorialApp } from "./app";
export { getPage, publicPaths, ORIGIN } from "./pages";
export function render(path: string) {
	return renderToString(<EditorialApp path={path} />);
}
