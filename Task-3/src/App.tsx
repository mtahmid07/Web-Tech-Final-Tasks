import { useContext, useEffect } from 'react'
import './App.css'
import AddStudentForm from './AddStudentForm'
import DashboardHeader from './DashboardHeader'
import SearchBar from './SearchBar'
import SortControls from './SortControls'
import StudentCard from './StudentCard'
import { StudentContext } from './StudentContext'

export default function App() {
    let { loading, visibleStudents } = useContext(StudentContext)

    // browser tab title follows the number of displayed students
    useEffect(() => {
        if (loading) {
            document.title = "Dashboard — Loading..."
        } else {
            document.title = `Dashboard — ${visibleStudents.length} ${visibleStudents.length === 1 ? "Student" : "Students"}`
        }
    }, [loading, visibleStudents.length])

    return (
        <>
            <DashboardHeader
                title="Student Dashboard"
                tagline="Track students, courses and grades in one place"
            ></DashboardHeader>

            <main className="dashboardMain" id="students">
                <h2>Students</h2>

                <div className="toolbar">
                    <SearchBar></SearchBar>
                    <SortControls></SortControls>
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
                                        ></StudentCard>
                                    ))
                                }
                            </div>
                        )
                    )
                }
            </main>

            {
                (!loading) ? (
                    <section className="dashboardMain" id="add-student">
                        <h2>Add Student</h2>
                        <AddStudentForm></AddStudentForm>
                    </section>
                ) : null
            }
        </>
    )
}