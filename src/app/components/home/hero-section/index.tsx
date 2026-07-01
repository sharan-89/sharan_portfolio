import { getImgPath } from "@/utils/image";
import Image from "next/image";

const index = () => {
  return (
    <section className="relative hero-section overflow-hidden pt-35 md:pt-40 pb-12 lg:pb-30 xl:pt-52">
      <div className="container">
        <div className="lg:flex grid grid-cols-1 sm:grid-cols-2 gap-7 md:gap-4 items-center">
          <div className="flex flex-col gap-4 md:gap-7 max-w-2xl">
            <div>
              <div className="flex items-center gap-8">
                <h1>I'm Sharan</h1>
                <div className="wave">
                  <Image
                    src={getImgPath("/images/home/banner/wave-icon.svg")}
                    alt="wave-icon"
                    width={62}
                    height={62}
                    className=""
                  />
                </div>
              </div>
              <h2>Software developer</h2>
            </div>
            <p className="text-secondary font-normal max-w-lg xl:max-w-2xl text-lg leading-relaxed">
              I am a Full Stack Developer focused on building scalable web applications with Java and the Spring ecosystem. I design robust
              backend systems, high-performance RESTful APIs, and responsive
              frontend experiences using React.js and Tailwind CSS. My work
              bridges secure system architecture with practical AI-powered
              automation to solve real business problems.
            </p>
          </div>
          <Image
            src={getImgPath("/Sharan2.png")}
            alt="sharan-profile"
            width={685}
            height={650}
            className="block lg:hidden object-cover"
          />
        </div>
      </div>
      <div className="absolute right-0 top-0 hidden h-auto w-1/2 lg:block 2xl:h-171.5 2xl:w-187.5">
        <Image
          src={getImgPath("/Sharan2.png")}
          alt="sharan-profile"
          width={685}
          height={650}
          className="absolute right-0 top-0 z-1 object-cover"
        />
      </div>
    </section>
  );
};

export default index;
