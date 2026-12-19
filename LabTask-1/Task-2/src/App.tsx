import { useEffect, useState } from 'react'
import './App.css'
import DashboardHeader from './DashboardHeader'
import SearchBar from './SearchBar'
import SortControls from './SortControls'
import type { SortOption } from './SortControls'
import StudentCard from './StudentCard'

export type Student = {
    id: string,
    name: string,
    avatar: string,
    gpa: number,
    major: string,
    courses: string[],
}

const studentData: Student[] = [
    {
        id: "2301001",
        name: "Aisha Rahman",
        avatar: "/avatars/avatar1.svg",
        gpa: 3.85,
        major: "Computer Science",
        courses: ["Advanced Web Tech", "Algorithms", "Databases"],
    },
    {
        id: "2301002",
        name: "Tanvir Hasan",
        avatar: "/avatars/avatar2.svg",
        gpa: 3.4,
        major: "Software Engineering",
        courses: ["Software Design", "Networks"],
    },
    {
        id: "2301003",
        name: "Nusrat Jahan",
        avatar: "/avatars/avatar3.svg",
        gpa: 3.95,
        major: "Data Science",
        courses: ["Machine Learning", "Statistics", "Python"],
    },
    {
        id: "2301004",
        name: "Rafiul Karim",
        avatar: "/avatars/avatar4.svg",
        gpa: 2.9,
        major: "Electrical Engineering",
        courses: ["Circuits", "Signals"],
    },
    {
        id: "2301005",
        name: "Mehedi Hasan",
        avatar: "/avatars/avatar5.svg",
        gpa: 3.1,
        major: "Computer Science",
        courses: ["Operating Systems", "Compilers", "Algorithms", "Discrete Math"],
    },
    {
        id: "2301006",
        name: "Sadia Islam",
        avatar: "/avatars/avatar6.svg",
        gpa: 3.65,
        major: "Business Analytics",
        courses: ["Marketing", "Excel", "Statistics"],
    },
]

export default function App() {
    let [students, setStudents] = useState<Student[]>([])
    let [loading, setLoading] = useState<boolean>(true)
    let [query, setQuery] = useState<string>("")
    let [sortBy, setSortBy] = useState<SortOption>("default")
    let [favorites, setFavorites] = useState<string[]>([])

    // simulated API call: data arrives after 1.5 seconds
    useEffect(() => {
        let timer = setTimeout(() => {
            setStudents(studentData)
            setLoading(false)
        }, 1500)

        // cleanup: cancel the timer if the component unmounts before it fires
        return () => {
            clearTimeout(timer)
        }
    }, [])

    // derived data: filter first, then sort (state itself is never changed)
    let searchText: string = query.trim().toLowerCase()
    let visibleStudents: Student[] = students.filter((s) =>
        s.name.toLowerCase().includes(searchText) || s.major.toLowerCase().includes(searchText)
    )
    if (sortBy === "name") {
        visibleStudents.sort((a, b) => a.name.localeCompare(b.name))
    } else if (sortBy === "gpa") {
        visibleStudents.sort((a, b) => b.gpa - a.gpa)
    }

    // browser tab title follows the number of displayed students
    useEffect(() => {
        if (loading) {
            document.title = "Dashboard — Loading..."
        } else {
            document.title = `Dashboard — ${visibleStudents.length} ${visibleStudents.length === 1 ? "Student" : "Students"}`
        }
    }, [loading, visibleStudents.length])

    // lifted state: cards tell App when a favorite changes
    function handleFavoriteChange(id: string, value: boolean) {
        if (value) {
            setFavorites((prev) => [...prev, id])
        } else {
            setFavorites((prev) => prev.filter((f) => f !== id))
        }
    }

    let averageGpa: string = students.length === 0
        ? "0.00"
        : (students.reduce((sum, s) => sum + s.gpa, 0) / students.length).toFixed(2)

    return (
        <>
            <DashboardHeader
                title="Student Dashboard"
                tagline="Track students, courses and grades in one place"
                totalStudents={students.length}
                averageGpa={averageGpa}
                favoriteCount={favorites.length}
            ></DashboardHeader>

            <main className="dashboardMain" id="students">
                <h2>Students</h2>

                <div className="toolbar">
                    <SearchBar query={query} onQueryChange={setQuery}></SearchBar>
                    <SortControls sortBy={sortBy} onSortChange={setSortBy}></SortControls>
                </div>

                {
                    (loading) ? (
                        <div className="loadingBox">
                            <div className="spinner"></div>
                            <p>Loading students...</p>
                        </div>
                    ) : (
                        (visibleStudents.length === 0) ? (
                            <p className="emptyMessage">No students match your search.</p>
                        ) : (
                            <div className="studentGrid">
                                {
                                    visibleStudents.map((s) => (
                                        <StudentCard
                                            key={s.id}
                                            name={s.name}
                                            id={s.id}
                                            avatar={s.avatar}
                                            gpa={s.gpa}
                                            major={s.major}
                                            courses={s.courses}
                                            isFavorite={favorites.includes(s.id)}
                                            onFavoriteChange={handleFavoriteChange}
                                        ></StudentCard>
                                    ))
                                }
                            </div>
                        )
                    )
                }
            </main>
        </>
    )
}