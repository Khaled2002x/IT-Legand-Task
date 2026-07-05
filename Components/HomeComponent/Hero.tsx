import Image from "next/image";
import React from "react";
import HeroImage from "../../public/HeroImage.png";
import { IoLogoInstagram } from "react-icons/io";
import { FaFacebook, FaLinkedin, FaStopwatch } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";
const Icons = [
  <IoLogoInstagram />,
  <FaFacebook />,
  <FaTwitter />,
  <FaLinkedin />,
];

export default function Hero() {
  return (
    <div className="Hero flex flex-col gap-2">
      <Image alt="Hero" src={HeroImage} />
      <div className="Icons flex gap-2 mt-2 items-center">
        {Icons.map((icon, index) => (
          <span
            key={index}
            className="text-[48px] flex justify-center items-center text-gray-500 p-2 size-10 border border-gray-500 rounded-full"
          >
            {icon}
          </span>
        ))}
      </div>
    </div>
  );
}
