import {useState, useEffect} from 'react'

function Category () {
  const [categories, setcategories] = useState([]); //takes the categories arr
  const [category, setcategory] = useState("");  // takes what the user picked
  const [catMeals, setcatMeals] = useState([]);  // takes the dishes in the categories

 useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`)
    .then((list) => list.json())
    .then((arr) => setcategories(arr.categories || []))
}, []);
  

  function HandleCategory(e) {
   const select = e.target.value;
   setcategory(select);

   if(select === "") {
    setcatMeals([]);
    return;
   }
     fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(select)}`)
    .then((res) => res.json())
    .then((data) => setcatMeals(data.meals || []));
}
  
    return(
        <>
          <div>
      <select value={category} onChange={HandleCategory}>
        <option value="" > Select a Category</option>
        {categories.map((cat) => (
          <option key={cat.strCategory} value={cat.strCategory}>
          {cat.strCategory}
          </option>
        ))}
      </select>
    </div>

    {catMeals.map((meal) => (
      <div key={meal.idMeal}>{meal.strMeal}</div>
    ))}
        </>
    )
}

export default Category