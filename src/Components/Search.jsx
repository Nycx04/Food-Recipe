import {useState} from 'react';
import './Search.css'

// ---------- CHANGED: accept onResults ----------
function Search ({ onResults }) {
// -----------------------------------------------
  const [search, setsearch] = useState("");
  // ---------- REMOVED: arr and hassearched states ----------

  function func(e) {
    e.preventDefault();

    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(search)}`)
    .then((res) => res.json())
    // ---------- CHANGED: send results to Home ----------
    .then((json) => onResults(json.meals || []))
    // ---------------------------------------------------
  }

  // ---------- REMOVED: results list and "No results" (Home shows them) ----------
  return(
    <form onSubmit={func}>
      <input className='SearchBar' value={search} onChange={(typing) => setsearch(typing.target.value)}></input>
      <button className='Searchbtn' type="submit">Search</button>
    </form>
  )
}

export default Search