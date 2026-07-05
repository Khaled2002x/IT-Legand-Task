import { IoLogoInstagram } from "react-icons/io";

export default function Header() {
  return (
    <div>
      <div className=" flex items-center gap-2">
        <p className="text-gray-400">Home</p> {">"}{" "}
        <p className="text-gray-400">Course</p> {">"}{" "}
        <p className="text-black ">Course Details</p>
      </div>
      <div className="">
        <h1 className="text-2xl m-0 font-bold text-black mt-2">
          Starting SEO as your Home
        </h1>
      </div>
    </div>
  );
}
