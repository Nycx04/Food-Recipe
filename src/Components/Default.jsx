import { useState, useEffect } from 'react'
import './Default.css'

 // swap in the meals you want

function DefaultMeals() {
    const ids = ['52772', '52795', '52940', '52771', '52874', '52959']
    const [meals, setMeals] = useState([])

    useEffect(() => {
        Promise.all(
            ids.map((id) =>
                fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
                    .then((res) => res.json())
                    .then((data) => data.meals?.[0])
            )
        ).then((results) => setMeals(results.filter(Boolean)))
    }, [])

    return (
        <div className="meal-grid">
            {meals.map((meal) => (
                <div key={meal.idMeal}>
                    <img src={meal.strMealThumb} alt={meal.strMeal} />
                    <p>{meal.strMeal}</p>
                </div>
            ))}
        </div>
    )
}

export default DefaultMeals