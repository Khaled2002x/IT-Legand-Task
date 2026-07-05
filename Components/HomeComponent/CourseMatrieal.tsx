import React from "react";
import { LuBookOpen, LuClock3, LuGlobe, LuUsers } from "react-icons/lu";
const courseInfo = [
  {
    id: 1,
    icon: LuClock3,
    label: "Duration",
    value: "3 weeks",
  },
  {
    id: 2,
    icon: LuBookOpen,
    label: "Lessons",
    value: "8",
  },
  {
    id: 3,
    icon: LuUsers,
    label: "Enrolled",
    value: "65 students",
  },
  {
    id: 4,
    icon: LuGlobe,
    label: "Language",
    value: "English",
  },
];
export default function CourseMatrieal() {
  return (
    <div className="CourseMatrieal bg-white rounded-2xl p-4 flex flex-col gap-2 mt-4">
      <h4 className="text-lg font-semibold text-gray-900 ">Course Material</h4>
      <div className=" grid grid-cols-1 md:grid-cols-2 gap-x-7 gap-y-4 mt-2">
        {courseInfo.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="flex items-center justify-between border-b border-gray-200 pb-3 last:border-none"
            >
              <div className="flex items-center gap-3">
                <Icon className="text-lg text-gray-700" />

                <span className="text-sm text-gray-500">{item.label}:</span>
              </div>

              <span className="text-sm font-medium text-gray-900">
                {item.value}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
