import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import PropTypes from 'prop-types'
import { StudentContext } from './StudentContext'
import type { SortOption } from './StudentContext'
import { studentData } from './studentData'
import type { Student } from './studentData'

interface studentProviderProp {
    children: ReactNode,
}

export default function StudentProvider({ children }: studentProviderProp) {
    let [students, setStudents] = useState<Student[]>([])
    let [loading, setLoading] = useState<boolean>(true)
    let [query, setQuery] = useState<string>("")
    let [sortBy, setSortBy] = useState<SortOption>("default")
    let [favorites, setFavorites] = useState<string[]>([])

    // rehydrate on app load: use saved data if it exists, otherwise simulate the API call
    useEffect(() => {
        let savedStudents: string | null = localStorage.getItem("students")
        let savedFavorites: string | null = localStorage.getItem("favorites")

        if (savedStudents !== null) {
            try {
                setStudents(JSON.parse(savedStudents))
                setFavorites(savedFavorites !== null ? JSON.parse(savedFavorites) : [])
                setLoading(false)
                return
            } catch {
                // saved data is corrupted, so ignore it and fetch fresh data
            }
        }

        let timer = setTimeout(() => {
            setStudents(studentData)
            setLoading(false)
        }, 1500)

        return () => {
            clearTimeout(timer)
        }
    }, [])

    // persist: save every time the list or the favorites change
    useEffect(() => {
        if (loading) {
            return // do not overwrite saved data with the empty starting list
        }
        localStorage.setItem("students", JSON.stringify(students))
        localStorage.setItem("favorites", JSON.stringify(favorites))
    }, [students, favorites, loading])

    // derived data: filter first, then sort
    let searchText: string = query.trim().toLowerCase()
    let visibleStudents: Student[] = students.filter((s) =>
        s.name.toLowerCase().includes(searchText) || s.major.toLowerCase().includes(searchText)
    )
    if (sortBy === "name") {
        visibleStudents.sort((a, b) => a.name.localeCompare(b.name))
    } else if (sortBy === "gpa") {
        visibleStudents.sort((a, b) => b.gpa - a.gpa)
    }

    function toggleFavorite(id: string) {
        setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))
    }

    function addStudent(student: Student) {
        setStudents((prev) => [...prev, student])
    }

    function removeStudent(id: string) {
        setStudents((prev) => prev.filter((s) => s.id !== id))
        setFavorites((prev) => prev.filter((f) => f !== id))
    }

    return (
        <StudentContext.Provider
            value={{
                students,
                visibleStudents,
                loading,
                query,
                setQuery,
                sortBy,
                setSortBy,
                favorites,
                toggleFavorite,
                addStudent,
                removeStudent,
            }}
        >
            {children}
        </StudentContext.Provider>
    )
}

StudentProvider.propTypes = {
    children: PropTypes.node.isRequired,
}