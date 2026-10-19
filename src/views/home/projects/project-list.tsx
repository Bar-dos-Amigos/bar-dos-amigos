import { AnimatedDiv } from "@/components/section";
import { ProjectItem } from "./project-item";

export { projects } from "@/config/community";
import { projects } from "@/config/community";

export function ProjectList(): React.JSX.Element {
	return (
		<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
			{projects.map((item, index) => (
				<AnimatedDiv
					key={item.id}
					transition={{
						duration: 0.5 + index * 0.2,
						delay: index * 0.1,
					}}
				>
					<ProjectItem key={item.id} data={item} />
				</AnimatedDiv>
			))}
		</div>
	);
}
