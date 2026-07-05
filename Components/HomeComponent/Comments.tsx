import Image from "next/image";
import React from "react";
import UserImage from "../../public/confident-person.webp";

const reviews = [
  {
    id: 1,
    image: UserImage,
    name: "Student Name Goes Here",
    date: "Oct 10, 2021",
    review:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 2,
    image: UserImage,
    name: "Student Name Goes Here",
    date: "Oct 15, 2021",
    review:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 3,
    image: UserImage,
    name: "Student Name Goes Here",
    date: "Oct 19, 2021",
    review:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];
export default function Comments() {
  return (
    <div className="comments">
      <h4 className="text-lg font-semibold text-gray-900 mt-6 ">Comments</h4>
      <div className="divide-y divide-gray-200">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="flex items-start gap-4 py-6 first:pt-0 last:pb-0"
          >
            <div className="  rounded-full size-20 overflow-hidden ">
              <Image
                src={review.image}
                alt={review.name}
                className=" object-cover  w-full h-full m-auto"
              />
            </div>

            <div className="flex-1">
              <h3 className="text-[16px] font-semibold text-[#1A1A1A]">
                {review.name}
              </h3>

              <p className="mt-1 text-sm text-[#8C94A3]">{review.date}</p>

              <p className="mt-3 text-[15px] leading-7 text-[#6E7485]">
                {review.review}
              </p>
            </div>
          </div>
        ))}
      </div>
      <textarea
        name=""
        id=""
        className="w-full h-25 bg-white mt-4 p-2 border border-gray-300 rounded-md"
        placeholder="Write your comment here..."
      ></textarea>
      <button className="bg-green-500 text-white px-4 py-2 duration-300 transition-colors mt-2 hover:bg-blue-600">
        Submit here
      </button>
    </div>
  );
}
