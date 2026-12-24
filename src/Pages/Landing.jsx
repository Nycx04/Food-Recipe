import './Landing.css'
import { useNavigate } from 'react-router-dom'

function Landing() {
    const navigate = useNavigate()

    return (
        <main className="landing">
            <div className="landing-content">
                <h1>Cook like a chef</h1>
                <p>Find a recipe for whatever you’re craving, then make it in your own kitchen.</p>
                <button type="button" onClick={() => navigate('/Home')}>
                    Find a recipe
                </button>
            </div>
        </main>
    )
}

export default Landing