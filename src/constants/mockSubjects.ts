import { Subject } from "@/types";

export const mockSubjects: Subject[] = [
  {
    id: 1,
    code: "CS101",
    name: "Introduction to Computer Science",
    department: "Computer Science",
    description: "Foundational course covering basic programming concepts, algorithms, and problem-solving techniques using Python.",
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    code: "MATH201",
    name: "Calculus II",
    department: "Mathematics",
    description: "Advanced calculus covering integration techniques, infinite series, parametric equations, and polar coordinates.",
    createdAt: new Date().toISOString()
  },
  {
    id: 3,
    code: "ENG150",
    name: "Academic Writing and Research",
    department: "English",
    description: "Develops critical writing and research skills including essay composition, citation methods, and argumentative analysis.",
    createdAt: new Date().toISOString()
  }
];
