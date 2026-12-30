import {useState, useEffect} from 'react'
import './Category.css'

// ---------- CHANGED: accept props from Home ----------
function Category ({ category, onSelect, onResults }) {
// -----------------------------------------------------
  const [categories, setcategories] = useState([]);
  // ---------- REMOVED: category and catMeals states ----------

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`)
    .then((list) => list.json())
    .then((arr) => setcategories(arr.categories || []))
  }, []);

  function HandleCategory(e) {
    const select = e.target.value;
    // ---------- CHANGED: Home stores the selection ----------
    onSelect(select);
    // --------------------------------------------------------

    if(select === "") {
      // ---------- CHANGED: null brings back the defaults ----------
      onResults(null);
      // ------------------------------------------------------------
      return;
    }
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(select)}`)
    .then((res) => res.json())
    // ---------- CHANGED: send results to Home ----------
    .then((data) => onResults(data.meals || []));
    // ---------------------------------------------------
  }

  // ---------- REMOVED: extra Dropdown div and results list ----------
  return(
    <select value={category} onChange={HandleCategory}>
      <option value="">Categories</option>
      {categories.map((cat) => (
        <option key={cat.strCategory} value={cat.strCategory}>
          {cat.strCategory}
        </option>
      ))}
    </select>
  )
}

export default Category