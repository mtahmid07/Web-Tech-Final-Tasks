import { useContext } from 'react'
import PropTypes from 'prop-types'
import './App.css'
import CourseTag from './CourseTag'
import StatBadge from './StatBadge'
import { StudentContext } from './StudentContext'

interface studentCardProp {
    name: string,
    id: string,
    avatar: string,
    gpa: number,
    major: string,
    courses: string[],
}

const courseColors: string[] = ["#6366f1", "#0ea5e9", "#ec4899", "#f59e0b", "#10b981", "#8b5cf6"]

export default function StudentCard({ name, id, avatar, gpa, major, courses }: studentCardProp) {
    // favorites and remove now come from the context, no prop drilling
    let { favorites, toggleFavorite, removeStudent } = useContext(StudentContext)
    let isFav: boolean = favorites.includes(id)

    // every course is worth 3 credits
    let credits: number = courses.length * 3

    // students added from the form have no picture, so show their initials instead
    let initials: string = name.split(" ").filter((w) => w !== "").map((w) => w[0]).slice(0, 2).join("").toUpperCase()

    return (
        <div className="studentCard">
            <div className="studentCardTop">
                {
                    (avatar !== "") ? (
                        <img className="studentAvatar" src={avatar} alt={name}></img>
                    ) : (
                        <div className="studentAvatar avatarInitials">{initials}</div>
                    )
                }
                <div className="studentInfo">
                    <h3>{name}</h3>
                    <p className="studentMeta">ID: {id}</p>
                    <p className="studentMeta">{major}</p>
                </div>
                <button
                    className={isFav ? "favButton favActive" : "favButton"}
                    onClick={() => { toggleFavorite(id) }}
                    title="Toggle favorite"
                >
                    {isFav ? "★" : "☆"}
                </button>
            </div>

            <div className="statRow">
                <StatBadge label="GPA" value={gpa.toFixed(2)}></StatBadge>
                <StatBadge label="Credits" value={credits}></StatBadge>
            </div>

            <div className="tagRow">
                {
                    courses.map((c, index) => (
                        <CourseTag key={index} courseName={c} color={courseColors[index % courseColors.length]}></CourseTag>
                    ))
                }
            </div>

            <button className="removeButton" onClick={() => { removeStudent(id) }}>Remove Student</button>
        </div>
    )
}

StudentCard.propTypes = {
    name: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    gpa: PropTypes.number.isRequired,
    major: PropTypes.string.isRequired,
    courses: PropTypes.arrayOf(PropTypes.string).isRequired,
}