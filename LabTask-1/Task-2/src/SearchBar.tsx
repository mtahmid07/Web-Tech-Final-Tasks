import PropTypes from 'prop-types'
import './App.css'

interface searchBarProp {
    query: string,
    onQueryChange: (newQuery: string) => void,
}

export default function SearchBar({ query, onQueryChange }: searchBarProp) {
    return (
        <input
            className="searchBar"
            type="text"
            placeholder="Search by name or major..."
            value={query}
            onChange={(e) => { onQueryChange(e.target.value) }}
        ></input>
    )
}

SearchBar.propTypes = {
    query: PropTypes.string.isRequired,
    onQueryChange: PropTypes.func.isRequired,
}