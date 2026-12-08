export const technologies = {
  javascript: { name: "JavaScript", image: "/assets/logo/js.png" },
  typescript: { name: "TypeScript", image: "/assets/logo/typescript.png" },
  react: { name: "React", image: "/assets/logo/react.png" },
  nextjs: { name: "Next.js", image: "/assets/logo/nextjs.png" },
  redux: { name: "Redux", image: "/assets/logo/redux.png" },
  tailwind: { name: "Tailwind CSS", image: "/assets/logo/tailwind.png" },
  node: { name: "Node.js", image: "/assets/logo/node.png" },
  express: { name: "Express.js", image: "/assets/logo/express.png" },
  mysql: { name: "MySQL", image: "/assets/logo/mysql.png" },
  mongodb: { name: "MongoDB", image: "/assets/logo/mongo.png" },
  mongoose: { name: "Mongoose", image: "/assets/logo/mongoose.png" },
  jwt: { name: "JWT", image: "/assets/logo/jwt.png" },
  flutter: { name: "Flutter", image: "/assets/logo/flutter.png" },
  dart: { name: "Dart", image: "/assets/logo/dart.png" },
  androidStudio: { name: "Android Studio", image: "/assets/logo/android-studio.png" },
  github: { name: "GitHub", image: "/assets/logo/github.png" },
  git: { name: "Git", image: "/assets/logo/git.png" },
  postman: { name: "Postman", image: "/assets/logo/postman.png" },
  vscode: { name: "VS Code", image: "/assets/logo/vscode.png" },
  figma: { name: "Figma", image: "/assets/logo/figma.png" },
  zod: { name: "Zod", image: "/assets/logo/zod.png" },
} as const;

export type TechnologyId = keyof typeof technologies;

export const technologyGroups = [
  { title: "Mobile Development", items: ["flutter", "dart", "androidStudio"] },
  { title: "Frontend Development", items: ["nextjs", "react", "typescript", "javascript", "redux", "tailwind"] },
  { title: "Backend Development", items: ["node", "express", "jwt"] },
  { title: "Databases", items: ["mysql", "mongodb", "mongoose"] },
  { title: "Design & Development Tools", items: ["figma", "git", "github", "vscode", "postman", "zod"] },
] as const satisfies readonly { title: string; items: readonly TechnologyId[] }[];
