import Comments from "@/Components/HomeComponent/Comments";
import CourseMatrieal from "@/Components/HomeComponent/CourseMatrieal";
import CourseTopics from "@/Components/HomeComponent/CourseTopics";
import Header from "@/Components/HomeComponent/Header";
import Hero from "@/Components/HomeComponent/Hero";

export default function Home() {
  return (
    <div className="px-3 bg-gray-200 min-h-screen w-full py-4 grid grid-cols-1 md:grid-cols-12  gap-4 sm:gap-8 lg:gap-12 xl:gap-16 ">
      <div className="left col-span-12 md:col-span-7 lg:col-span-8 flex flex-col gap-5">
        <Header />
        <Hero />
        <CourseMatrieal />
        <Comments />
      </div>
      <div className="right w-full col-span-12 md:col-span-5 lg:col-span-4 flex flex-col gap-5">
        <CourseTopics />
      </div>
    </div>
  );
}
