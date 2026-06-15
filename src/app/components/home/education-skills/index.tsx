import { getImgPath } from "@/utils/image";
import Image from "next/image";

const education = [
  {
    title: "SEA College of Science, Commerce and Arts, MCA - 2022-2024",
    description: "CGPA: 8.57",
  },
  {
    title: "CMR University, BCA - 2019-2022",
    description: "CGPA: 6.7",
  },
  {
    title: "Narayana PU College, PCMC - 2017-2019",
    description: "Percentage: 73%",
  },
];

const EducationSkills = () => {
  return (
    <section>
      <div className="border-t border-softGray overflow-hidden">
        <div className="container relative z-10">
          <Image
            src={getImgPath(
              "/images/home/education-skill/edu-skill-vector.svg"
            )}
            alt="vector"
            width={260}
            height={170}
            className="no-print absolute top-0 left-0 transform -translate-y-1/2"
          />
          <div className="relative z-10 py-16 md:py-32">
            <div className="flex items-center justify-between gap-2 border-b border-black pb-7 mb-9 xl:mb-16">
              <h2>Education</h2>
              <p className="text-xl text-orange-500">( 03 )</p>
            </div>
            <div className="flex flex-col items-start gap-10 xl:gap-20">
              <div className="w-full lg:max-w-md flex flex-col gap-6 xl:gap-8">
                {education.map((value, index) => (
                  <div key={index} className="flex items-start gap-6">
                    <div className="no-print mt-2.5 w-3.5 h-3.5 rounded-full border-1 bg-white flex items-center justify-center border-black">
                      <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                    </div>
                    <div className="flex-1 flex flex-col gap-2">
                      <h5>{value.title}</h5>
                      <p className="font-normal">{value.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSkills;
