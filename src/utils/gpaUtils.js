export const GRADE_POINTS = [
  { label: 'O / A+', value: 10 },
  { label: 'A', value: 9 },
  { label: 'B+', value: 8 },
  { label: 'B', value: 7 },
  { label: 'C', value: 6 },
  { label: 'D', value: 5 },
  { label: 'F', value: 0 },
]

export function makeSubject() {
  return {
    id: crypto.randomUUID(),
    name: '',
    credits: 3,
    grade: 10,
  }
}

export function makeSemester(index) {
  return {
    id: crypto.randomUUID(),
    label: `Semester ${index}`,
    subjects: [makeSubject()],
  }
}

/** SGPA for a single semester: sum(credits * grade) / sum(credits) */
export function calcSGPA(subjects) {
  const totalCredits = subjects.reduce((sum, s) => sum + Number(s.credits || 0), 0)
  if (totalCredits === 0) return 0
  const weighted = subjects.reduce((sum, s) => sum + Number(s.credits || 0) * Number(s.grade || 0), 0)
  return weighted / totalCredits
}

/** CGPA across all semesters, weighted by each semester's total credits */
export function calcCGPA(semesters) {
  let totalCredits = 0
  let weighted = 0
  semesters.forEach((sem) => {
    sem.subjects.forEach((s) => {
      totalCredits += Number(s.credits || 0)
      weighted += Number(s.credits || 0) * Number(s.grade || 0)
    })
  })
  if (totalCredits === 0) return 0
  return weighted / totalCredits
}

export function classify(gpa) {
  if (gpa >= 9) return { label: 'Outstanding', tone: 'teal' }
  if (gpa >= 8) return { label: 'Excellent', tone: 'amber' }
  if (gpa >= 7) return { label: 'Very Good', tone: 'amber' }
  if (gpa >= 6) return { label: 'Good', tone: 'violet' }
  if (gpa >= 5) return { label: 'Satisfactory', tone: 'violet' }
  return { label: 'Needs Improvement', tone: 'red' }
}
