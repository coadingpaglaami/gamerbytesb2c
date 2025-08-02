import { CTABg } from "@/utils/image";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function CTA() {
    return (
        <div className="relative py-48 h-fit flex items-center">
            {/* Background image */}
            <Image
                className="absolute z-0 w-full h-full object-cover"
                src={CTABg}
                alt="Game Bytes Hero Section Background Image"
                fill
                priority
            />

            {/* Color overlay */}
            <div className="absolute z-1 w-full h-full bg-black/20"></div>
            {/* Adjust the /70 value (70% opacity) to your preference */}

            {/* Content overlay */}
            <div className="relative z-10 text-black w-full mx-auto max-w-[1440px] "> {/* Changed text to black for better contrast */}
                <div className="max-w-2xl grid gap-6 px-4">
                    <h1 className="font-bold leading-tight">
                        <span className="text-white">GAMING GEAR </span>
                        <span className="text-green">ADD-ONS</span>
                    </h1>
                    <p className="text-lg text-white"> {/* Changed text to black */}
                        Enjoy up to 60% off across all categories.
                    </p>
                    <button className="btn flex mt-20 justify-center items-center gap-2 bg-dark-blue text-white px-6 py-3 rounded-lg">
                        Shop now
                        <ArrowRight />
                    </button>
                </div>
            </div>
        </div>
    );
}