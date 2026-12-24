import './Home.css'
import { useState } from 'react'
import Search from '../Components/Search'
import Category from '../Components/Category'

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
           
           <main className='Dropdown'>
            <Category category={category} onSelect={setCategory} onResults={setMeals} />


            {meals?.length === 0 && (
                <p className="home-empty">No recipes found. Try another word.</p>
            )}

            <ul className="recipe-grid">
                {meals?.map((meal) => (
                    <li key={meal.idMeal} className="recipe-card">
                        <img src={meal.strMealThumb} alt="" loading="lazy" />
                        <h2>{meal.strMeal}</h2>
                    </li>
                ))}
            </ul>
            </main>
        </div>
    )
}

export default Home