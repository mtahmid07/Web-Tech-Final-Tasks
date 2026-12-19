import { useContext } from 'react'
import './App.css'
import { StudentContext } from './StudentContext'

// no props any more: the sort preference lives in StudentContext
export default function SortControls() {
    let { sortBy, setSortBy } = useContext(StudentContext)

    return (
        <div className="sortControls">
            <span>Sort by:</span>
            <button
                className={sortBy === "default" ? "sortButton activeSort" : "sortButton"}
                onClick={() => { setSortBy("default") }}
            >Default</button>
            <button
                className={sortBy === "name" ? "sortButton activeSort" : "sortButton"}
                onClick={() => { setSortBy("name") }}
            >Name (A-Z)</button>
            <button
                className={sortBy === "gpa" ? "sortButton activeSort" : "sortButton"}
                onClick={() => { setSortBy("gpa") }}
            >GPA (high to low)</button>
        </div>
    )
}