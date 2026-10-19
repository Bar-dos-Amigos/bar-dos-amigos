"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { useDotButton } from "./carousel-dots";
import { ProjectItem } from "./sponsor-item";

export { sponsors } from "@/config/community";
import { sponsors } from "@/config/community";

export function SponsorList() {
	const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
		Autoplay({ delay: 5000 }),
	]);
	const { selectedIndex, scrollSnaps, onDotButtonClick } =
		useDotButton(emblaApi);

	return (
		<div className="w-full">
			<div className="overflow-hidden" ref={emblaRef}>
				<div className="flex">
					{sponsors.map((item) => (
						<div key={item.id} className="flex-none w-full sm:w-1/2 px-2">
							<ProjectItem data={item} />
						</div>
					))}
				</div>
			</div>

			<div className="flex justify-center mt-4 gap-2">
				{scrollSnaps.map((snap, index) => (
					<button
						type="button"
						key={snap}
						onClick={() => onDotButtonClick(index)}
						className={`lg:hidden w-3 h-3 rounded-full transition-colors ${
							index === selectedIndex ? "bg-orange-500" : "bg-gray-300"
						}`}
					/>
				))}
			</div>
		</div>
	);
}
