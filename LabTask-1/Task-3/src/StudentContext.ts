import { createContext } from 'react'
import type { Student } from './studentData'

export type SortOption = "default" | "name" | "gpa"

export type StudentContextType = {
    students: Student[],
    visibleStudents: Student[],
    loading: boolean,
    query: string,
    setQuery: (newQuery: string) => void,
    sortBy: SortOption,
    setSortBy: (option: SortOption) => void,
    favorites: string[],
    toggleFavorite: (id: string) => void,
    addStudent: (student: Student) => void,
    removeStudent: (id: string) => void,
}

// "{} as StudentContextType": the real value always comes from <StudentProvider>
export const StudentContext = createContext<StudentContextType>({} as StudentContextType)