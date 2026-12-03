import './CategoryCard.css'

function CategoryCard(props) {
  return (
    <div className="category-card">
      <img src={props.image} alt={props.name} />
      <h3>{props.name}</h3>
    </div>
  )
}

export default CategoryCard