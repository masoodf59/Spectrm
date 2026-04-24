import React from "react";
import { User, Search } from "lucide-react";
import { GetFullImageUrl } from "@/components/getImageUrl/GetFullImageUrl";
import { dummyUser } from "@/assets/icons";
import { FormInput } from "@/components";

interface Person {
  image: string;
  name: string;
  profession: string;
  description: string;
}

const people: Person[] = [
  {
    image: "https://via.placeholder.com/40", // Use an actual image URL here
    name: "Michael Chen",
    profession: "Therapist",
    description:
      "Hi Admin, I need to request time off for next week. Can you help me reschedule my sessions with Marcus?",
  },
  {
    image: "https://via.placeholder.com/40", // Use an actual image URL here
    name: "Emily Rodriguez",
    profession: "Parent",
    description:
      "Hi Jhon, I need to request time off for next week. Can you help me reschedule my sessions with Marcus?",
  },
];

const Sidebar: React.FC = () => {
  const getProfessionColor = (val: string) => {
    if (val?.toLowerCase() === "therapist") {
      return "px-3 rounded-full bg-green-100 text-green-700 border border-green-400 text-sm";
    } else {
      return "px-3 rounded-full bg-blue-100 text-blue-700 border border-blue-400 text-sm";
    }
  };
  return (
    <div className="w-1/4 bg-white rounded-xl shadow-lg p-4 flex flex-col overflow-y-scroll scrollbar-hide h-[74vh]">
      {/* Search Bar */}
      <div className="flex items-center mb-6">
        <FormInput
          name=""
          placeholder="Search Contacts"
          leftIcon={<Search size={18} className="text-gray-500" />}
          className="w-full"
        />
      </div>

      {/* Active Chat List with Scroll */}
      <div className="space-y-4 flex-1 overflow-y-auto scrollbar-hide">
        {people.map((person, index) => (
          <div
            key={index}
            className="flex items-start shrink-0  p-4  rounded-lg shadow border border-gray-200 mb-4"
          >
            <div className="h-10 w-10 shrink-0 rounded-full overflow-hidden">
              <img
                src={GetFullImageUrl("", dummyUser)}
                alt={person.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="ml-3 w-full">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-sm text-[#1F1F1F]">
                  {person.name}
                </p>
                <p
                  className={`${getProfessionColor(
                    person?.profession,
                  )} text-xs font-semibold`}
                >
                  {person.profession}
                </p>
              </div>
              <p className="text-xs text-gray-400">{person.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
