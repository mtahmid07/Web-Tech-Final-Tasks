import { useContext } from 'react'
import PropTypes from 'prop-types'
import './App.css'
import StatBadge from './StatBadge'
import { StudentContext } from './StudentContext'
import { ThemeContext } from './ThemeContext'

interface dashboardHeaderProp {
    title: string,
    tagline: string,
}

export default function DashboardHeader({ title, tagline }: dashboardHeaderProp) {
    let { students, favorites } = useContext(StudentContext)
    let { theme, toggleTheme } = useContext(ThemeContext)

    let averageGpa: string = students.length === 0
        ? "0.00"
        : (students.reduce((sum, s) => sum + s.gpa, 0) / students.length).toFixed(2)

    return (
        <header className="dashboardHeader">
            <div className="headerTop">
                <div>
                    <h1>{title}</h1>
                    <p className="tagline">{tagline}</p>
                </div>
                <div className="statRow">
                    <StatBadge label="Students" value={students.length}></StatBadge>
                    <StatBadge label="Avg GPA" value={averageGpa}></StatBadge>
                    <StatBadge label="Favorites" value={favorites.length}></StatBadge>
                </div>
            </div>

            <nav className="navBar">
                <a href="#top">Home</a>
                <a href="#students">Students</a>
                <a href="#add-student">Add Student</a>
                <button className="themeButton" onClick={toggleTheme}>
                    {theme === "light" ? "🌙 Dark mode" : "☀️ Light mode"}
                </button>
            </nav>
        </header>
    )
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired,
}