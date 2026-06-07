// In-memory student data store (shared across routes)
const students = [
  {
    id: 1,
    name: "Noha Najat",
    matric: "A22EC0001",
    course: "Software Engineering",
    gpa: 3.85,
  },
  {
    id: 2,
    name: "Hawkar Ali",
    matric: "A22EC0042",
    course: "Data Science",
    gpa: 3.6,
  },
  {
    id: 3,
    name: "Khalid Hussein",
    matric: "A22EC0078",
    course: "Computer Networks",
    gpa: 3.4,
  },
];

let nextId = 4;

module.exports = { students, getNextId: () => nextId++ };
