import {useState} from 'react'

function Ingridient () {

  const [ing, seting] = useState("");
  const [searching, setsearching] = useState([]);
    
    function Ingridient (e) {
    e.preventDefault();
    
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(ing)}`)
    .then((res) => res.json())
    .then((obj) => setsearching(obj.meals || []))
  }
    
    return(
      <>
         <div>
      <h2>Search by Ingridient</h2>
      <form onSubmit={Ingridient}>
         <input value={ing} onChange={(type) => seting(type.target.value)}></input>
         <button type="submit">Search</button>
      </form>

      {searching.map((arr) => (
        <div key={arr.idMeal}>
          {arr.strMeal}
        </div>
      ))}
    </div>
      </>
    )
}

export default Ingridient