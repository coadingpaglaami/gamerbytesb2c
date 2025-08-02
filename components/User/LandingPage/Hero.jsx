import { HeroBg } from "@/utils/image";
import Image from "next/image";

export default function HeroSection() {
  return (
    <div className="relative py-48 h-fit flex items-center">
      {/* Background image */}
      <Image
        className="absolute z-0 w-full h-full object-cover"
        src={HeroBg}
        alt="Game Bytes Hero Section Background Image"
        fill
        priority
      />
      
      {/* Color overlay */}
      <div className="absolute z-1 w-full h-full bg-[#D9D9D9]/15"></div>
      {/* Adjust the /70 value (70% opacity) to your preference */}

      {/* Content overlay */}
      <div className="relative z-10 text-black w-full mx-auto max-w-[1440px] "> {/* Changed text to black for better contrast */}
        <div className="max-w-2xl grid gap-6 px-4">
          <h1 className="font-bold leading-tight">
            <span className="text-white">START BUYING</span><br />
            <span className="text-dark-blue">ON GAME BYTE</span>
          </h1>
          <p className="text-lg text-white"> {/* Changed text to black */}
            Reach more customers, manage your products easily, and grow your business with powerful tools built for sellers.
          </p>
          <button className="btn bg-dark-blue text-white px-6 py-3 rounded-lg">
            Shop now
          </button>
        </div>
      </div>
    </div>
  );
}