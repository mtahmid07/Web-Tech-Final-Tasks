import { useState } from 'react'
import PropTypes from 'prop-types'
import './App.css'
import CourseTag from './CourseTag'
import StatBadge from './StatBadge'

interface studentCardProp {
    name: string,
    id: string,
    avatar: string,
    gpa: number,
    major: string,
    courses: string[],
    isFavorite: boolean,
    onFavoriteChange: (id: string, value: boolean) => void,
}

const courseColors: string[] = ["#6366f1", "#0ea5e9", "#ec4899", "#f59e0b", "#10b981", "#8b5cf6"]

export default function StudentCard({ name, id, avatar, gpa, major, courses, isFavorite, onFavoriteChange }: studentCardProp) {
    // local state of the card: is this student marked as favorite?
    let [isFav, setIsFav] = useState<boolean>(isFavorite)

    function toggleFavorite() {
        let newValue: boolean = !isFav
        setIsFav(newValue)
        // tell the parent (App) so it can update the total favorite count
        onFavoriteChange(id, newValue)
    }

    // every course is worth 3 credits
    let credits: number = courses.length * 3

    return (
        <div className="studentCard">
            <div className="studentCardTop">
                <img className="studentAvatar" src={avatar} alt={name}></img>
                <div className="studentInfo">
                    <h3>{name}</h3>
                    <p className="studentMeta">ID: {id}</p>
                    <p className="studentMeta">{major}</p>
                </div>
                <button
                    className={isFav ? "favButton favActive" : "favButton"}
                    onClick={toggleFavorite}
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
    isFavorite: PropTypes.bool.isRequired,
    onFavoriteChange: PropTypes.func.isRequired,
}