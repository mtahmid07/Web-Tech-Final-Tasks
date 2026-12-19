import PropTypes from 'prop-types'
import './App.css'

export type SortOption = "default" | "name" | "gpa"

interface sortControlsProp {
    sortBy: SortOption,
    onSortChange: (option: SortOption) => void,
}

export default function SortControls({ sortBy, onSortChange }: sortControlsProp) {
    return (
        <div className="sortControls">
            <span>Sort by:</span>
            <button
                className={sortBy === "default" ? "sortButton activeSort" : "sortButton"}
                onClick={() => { onSortChange("default") }}
            >Default</button>
            <button
                className={sortBy === "name" ? "sortButton activeSort" : "sortButton"}
                onClick={() => { onSortChange("name") }}
            >Name (A-Z)</button>
            <button
                className={sortBy === "gpa" ? "sortButton activeSort" : "sortButton"}
                onClick={() => { onSortChange("gpa") }}
            >GPA (high to low)</button>
        </div>
    )
}

SortControls.propTypes = {
    sortBy: PropTypes.oneOf(["default", "name", "gpa"]).isRequired,
    onSortChange: PropTypes.func.isRequired,
}