import './Random.css'
// ---------- REMOVED: useState import and random state ----------

// ---------- CHANGED: accept onResults ----------
function Random({ onResults }) {
// -----------------------------------------------

  function RandomFunc (e) {
    e.preventDefault();

    fetch(`https://www.themealdb.com/api/json/v1/1/random.php`)
    .then((res) => res.json())
    // ---------- CHANGED: send the meal to Home ----------
    .then((obj) => onResults(obj.meals || []))
    // ----------------------------------------------------
  }

  // ---------- REMOVED: h2 with the meal name ----------
  return(
    <div className='Random'>
      <button type="button" onClick={RandomFunc}>Generate</button>
    </div>
  )
}

export default Random