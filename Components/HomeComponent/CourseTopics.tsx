import React from "react";
import { FiFileText, FiLock } from "react-icons/fi";
import ProgressBar from "./ProgressBar";
export const courseTopics = [
  {
    id: 1,
    title: "Week 1-4",
    description:
      "Advanced story telling techniques for writers: Personas, Characters & Plots",
    lessons: [
      {
        title: "Introduction",
        locked: true,
      },
      {
        title: "Course Overview",
        locked: true,
      },
      {
        title: "Course Overview",
        questions: 0,
        duration: "10 Minutes",
      },
      {
        title: "Course Exercise / Reference Files",
        locked: true,
      },
      {
        title: "Code Editor Installation (Optional if you have one)",
        locked: true,
      },
      {
        title: "Embedding PHP in HTML",
        locked: true,
      },
    ],
  },
  {
    id: 2,
    title: "Week 5-8",
    description:
      "Advanced story telling techniques for writers: Personas, Characters & Plots",
    lessons: [
      {
        title: "Defining Functions",
        locked: true,
      },
      {
        title: "Function Parameters",
        locked: true,
      },
      {
        title: "Return Values From Functions",
        questions: 2,
        duration: "15 Minutes",
      },
      {
        title: "Global Variable and Scope",
        locked: true,
      },
      {
        title: "Constants",
        locked: true,
      },
    ],
  },
];
export default function CourseTopics() {
  return (
    <div className=" flex flex-col gap-5 p-2 rounded-2xl">
      <h4>Course Topics</h4>
      <ProgressBar />
      <div className="space-y-8">
        {courseTopics.map((week) => (
          <div key={week.id} className="border border-[#E9EAF0] bg-white p-6">
            <h2 className="text-2xl font-semibold text-[#1D2026]">
              {week.title}
            </h2>

            <p className="mt-2 text-[#6E7485] leading-7">{week.description}</p>

            <div className="mt-6 divide-y divide-[#E9EAF0]">
              {week.lessons.map((lesson, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-4"
                >
                  <div className="flex items-center gap-3">
                    <FiFileText className="text-[#6E7485]" />

                    <p className="text-[15px] text-[#4E5566]">{lesson.title}</p>
                  </div>

                  {lesson.locked ? (
                    <FiLock className="text-[#6E7485]" />
                  ) : (
                    <div className="flex flex-col lg:flex-row items-center gap-2">
                      <span className="bg-[#EAFBF3] px-2 py-1 text-xs font-medium uppercase text-[#23BD72]">
                        {lesson.questions} Question
                      </span>

                      <span className="bg-[#FFF0F0] px-2 py-1 text-xs font-medium uppercase text-[#FF6636]">
                        {lesson.duration}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
