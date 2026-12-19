import { useContext } from 'react'
import './App.css'
import { StudentContext } from './StudentContext'

// no props any more: the query lives in StudentContext
export default function SearchBar() {
    let { query, setQuery } = useContext(StudentContext)

    return (
        <input
            className="searchBar"
            type="text"
            placeholder="Search by name or major..."
            value={query}
            onChange={(e) => { setQuery(e.target.value) }}
        ></input>
    )
}