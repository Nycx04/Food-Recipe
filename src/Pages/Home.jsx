import './Home.css'
import { useState } from 'react'
import Search from '../Components/Search'
import Category from '../Components/Category'
import DefaultMeals from '../Components/Default'
import Random from '../Components/Random'

function Home() {
    const [meals, setMeals] = useState(null) 
    const [category, setCategory] = useState('')

    function showSearch(results) {
        setCategory('') 
        setMeals(results)
    }

    return (
        <div className="home">
            <header className="home-header">
                <h1>What are we cooking?</h1>
                <Search onResults={showSearch} />
            </header>
           
           <main >
            <div className='Dropdown'>
            <Category category={category} onSelect={setCategory} onResults={setMeals} />
            {/* ---------- CHANGED: Random now sends its result to Home ---------- */}
            <Random onResults={showSearch} />
            {/* ------------------------------------------------------------------ */}
            </div>

            {/* ---------- CHANGED: defaults OR results, never both ---------- */}
            {meals === null ? (
                <DefaultMeals />
            ) : (
                <div className="meal-grid">
                    {meals.map((meal) => (
                        <div key={meal.idMeal}>
                            <img src={meal.strMealThumb} alt={meal.strMeal} />
                            <p>{meal.strMeal}</p>
                        </div>
                    ))}
                </div>
            )}
            {/* --------------------------------------------------------------- */}

            {meals?.length === 0 && (
                <p className="home-empty">No recipes found. Try another word.</p>
            )}
            </main>
        </div>
    )
}

export default Home