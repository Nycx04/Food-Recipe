import './Landing.css'
import { useNavigate } from 'react-router-dom'


function Landing () {
    const navigate = useNavigate();
    return(
        <div className='Parent-Box'>
           <button onClick={() => navigate("/Home")}>Cook like a Chef</button>
        </div>
    )
}

export default Landing