import type { Subject } from "@/types";

export const BACKEND_BASE_URL =
  import.meta.env.VITE_BACKEND_BASE_URL ?? "http://localhost:8000/api";

export const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
export const CLOUDINARY_UPLOAD_PRESET =
  import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

export const DEPARTMENTS = [
  "Computer Science",
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "English",
  "History",
  "Geography",
  "Economics",
  "Business Administration",
  "Engineering",
  "Psychology",
  "Electronics & Communication",
  "Sociology",
  "Political Science",
  "Philosophy",
  "Education",
  "Fine Arts",
  "Music",
  "Physical Education",
  "Law",
] as const;

export const DEPARTMENT_OPTIONS = DEPARTMENTS.map((dept) => ({
  value: dept,
  label: dept,
}));

export const MOCK_SUBJECTS: Subject[] = [
  {
    id: 1,
    code: "CS101",
    name: "Introduction to Computer Science",
    department: {
      id: 1,
      name: "Computer Science",
      code: "CS",
    },
    description:
      "An introductory course covering programming fundamentals, algorithms, and problem solving.",
  },
  {
    id: 2,
    code: "MATH201",
    name: "Linear Algebra",
    department: {
      id: 2,
      name: "Mathematics",
      code: "MATH",
    },
    description:
      "A study of vectors, matrices, linear transformations, and systems of linear equations.",
  },
  {
    id: 3,
    code: "PHYS110",
    name: "Classical Mechanics",
    department: {
      id: 3,
      name: "Physics",
      code: "PHYS",
    },
    description:
      "An introduction to motion, forces, energy, and the laws that govern physical systems.",
  },
];
