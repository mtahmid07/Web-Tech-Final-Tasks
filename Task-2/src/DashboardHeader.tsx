import PropTypes from 'prop-types'
import './App.css'
import StatBadge from './StatBadge'

interface dashboardHeaderProp {
    title: string,
    tagline: string,
    totalStudents: number,
    averageGpa: string,
    favoriteCount: number,
}

export default function DashboardHeader({ title, tagline, totalStudents, averageGpa, favoriteCount }: dashboardHeaderProp) {
    return (
        <header className="dashboardHeader">
            <div className="headerTop">
                <div>
                    <h1>{title}</h1>
                    <p className="tagline">{tagline}</p>
                </div>
                <div className="statRow">
                    <StatBadge label="Students" value={totalStudents}></StatBadge>
                    <StatBadge label="Avg GPA" value={averageGpa}></StatBadge>
                    <StatBadge label="Favorites" value={favoriteCount}></StatBadge>
                </div>
            </div>

            <nav className="navBar">
                <a href="#top">Home</a>
                <a href="#students">Students</a>
            </nav>
        </header>
    )
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired,
    totalStudents: PropTypes.number.isRequired,
    averageGpa: PropTypes.string.isRequired,
    favoriteCount: PropTypes.number.isRequired,
}