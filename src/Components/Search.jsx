import {useState} from 'react';
import './Search.css'

function Search () {
  const [search, setsearch] = useState("");
  const [arr, setarr] = useState([]);
  const [hassearched, sethassearched] = useState(false);

    function func(e) {
    e.preventDefault();
    sethassearched(true);

    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(search)}`)
    .then((res) => res.json())
    .then((json) => setarr(json.meals || []))
  }

    return(
    <>
        <form onSubmit={func}>
          <input className='SearchBar' value={search} onChange={(typing) => setsearch(typing.target.value)}></input>
        <button className='Searchbtn' type="Submit">Search</button>
      </form>
      {arr.map((recipe) => (
          <div key={recipe.idMeal}>
        {recipe.strMeal}
        </div>
      ))}

      {hassearched && arr.length === 0 && <h2>No results ;v</h2>}
    </>
    )
}


export default Search