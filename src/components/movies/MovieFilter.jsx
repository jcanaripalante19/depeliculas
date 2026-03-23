import { Form } from 'react-bootstrap'

function MovieFilter({ categories, selectedCategory, onChangeCategory }) {
  return (
    <div className="mb-4">
      <Form.Group>
        <Form.Label className="fw-semibold mb-2">Filtrar por categoría</Form.Label>
        <Form.Select
          value={selectedCategory}
          onChange={(e) => onChangeCategory(e.target.value)}
          className="bg-dark text-white border-secondary"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </Form.Select>
      </Form.Group>
    </div>
  )
}

export default MovieFilter