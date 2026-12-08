import RevealText from "./RevealText";
import Container from "./Container";
import SectionHeader from "./SectionHeader";
import Image from "next/image";

import { technologies } from "@/lib/technology";

type TechStackItem = { name: string; image: string };

const frontendImages = [technologies.javascript, technologies.typescript, technologies.react, technologies.nextjs, technologies.redux, technologies.tailwind];
const backendImages = [technologies.node, technologies.express, technologies.mysql, technologies.mongodb, technologies.mongoose, technologies.jwt];
const MobileAppsImages = [technologies.flutter, technologies.dart, technologies.androidStudio, technologies.github, technologies.git, technologies.postman];
const ToolsImages = [technologies.vscode, technologies.git, technologies.github, technologies.figma, technologies.postman, technologies.zod];

const OurTechStacks = () => {

  const renderStack = (stack: TechStackItem[]) =>
    stack.map((item, index) => (
      <div
        key={index}
        className={`border py-6 group w-full h-[120px] border-gray-200 dark:border-gray-600 ${
          index === stack.length - 1 ? "border-r-2 xl:border-r" : ""
        }`}
      >
        <Image
          height={60}
          width={60}
          src={item.image}
          alt={item.name}
          className={`mx-auto grayscale group-hover:grayscale-0 transition duration-300 ${
            item === technologies.nextjs
              ? "bg-gray-600 dark:bg-transparent cursor-pointer rounded-full border"
              : ""
          }`}
        />
        <span className="block md:text-lg w-full text-center transition duration-300 font-semibold opacity-0 group-hover:opacity-100">
          {item.name}
        </span>
      </div>
    ));

  return (
    <Container id="techStack">
      <SectionHeader
        id="technology-heading"
        eyebrow="TOOLS WE BUILD WITH"
        title="Our Technology Stack"
        highlight="Technology Stack"
        description="We use React and Next.js for web applications, Flutter for mobile apps, and Node.js with MySQL and MongoDB for backend services."
        className="mb-8"
      />
      <RevealText
        as="h3"
        inputString="FrontEnd"
        className="text-center font-semibold text-3xl lg:hidden block py-6"
      ></RevealText>
      <div className="grid grid-cols-3 md:grid-cols-3 mx-auto lg:grid-cols-7  items-center ">
        <RevealText
          as="h3"
          inputString="FrontEnd"
          className="text-3xl font-semibold border h-[120px] border-gray-200 dark:border-gray-600 lg:flex justify-center items-center hidden"
        />
        {renderStack(frontendImages)}
      </div>
      <RevealText
        as="h3"
        inputString="BackEnd"
        className="text-center font-semibold text-3xl lg:hidden block py-6"
      ></RevealText>
      <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-7  items-center">
        <RevealText
          as="h3"
          inputString="BackEnd"
          className="text-3xl font-semibold border h-[120px] border-gray-200 dark:border-gray-600 lg:flex justify-center items-center hidden"
        />
        {renderStack(backendImages)}
      </div>
      <RevealText
        as="h3"
        inputString="Mobile Apps"
        className="text-center font-semibold text-3xl lg:hidden block py-6"
      ></RevealText>
      <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-7  items-center   ">
        <RevealText
          as="h3"
          inputString="MobileApps"
          className="text-2xl xl:text-3xl font-semibold border h-[120px] border-gray-200 dark:border-gray-600 lg:flex justify-center items-center hidden"
        />
        {renderStack(MobileAppsImages)}
      </div>
      <RevealText
        as="h3"
        inputString="Tools"
        className="text-center font-semibold text-3xl lg:hidden block py-6"
      ></RevealText>
      <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-7  items-center   ">
        <RevealText
          as="h3"
          inputString="Tools"
          className="text-3xl font-semibold border h-[120px] border-gray-200 dark:border-gray-600 lg:flex justify-center items-center hidden"
        />
        {renderStack(ToolsImages)}
      </div>
    </Container>
  );
};

export default OurTechStacks;
