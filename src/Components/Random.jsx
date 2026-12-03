import { useState } from 'react';

function Random() {
    
    const [random, setrandom] = useState([]);

    function RandomFunc (e) {
   e.preventDefault();

   fetch(`https://www.themealdb.com/api/json/v1/1/random.php`)
   .then((res) => res.json())
   .then((obj) => setrandom(obj.meals[0]))
  }

    return(
    <>
      <div>
      <h2>Generate a random food recipe</h2>
      <button onClick={RandomFunc}>Generate</button>
      <h2>{random.strMeal}</h2>
    </div>
    </>
    )
}

export default Random