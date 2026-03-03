import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { formatNumber } from '../../components/utils/formatNumber';

const Pizza = () => {
  const { id } = useParams();
  const [pizza, setPizza] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5001/api/pizzas/${id}`)
      .then(response => response.json())
      .then(data => {
        setPizza(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error al cargar la pizza:', error);
        setError('Error al cargar la pizza');
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="container my-5 text-center">Cargando...</div>;
  }

  if (error) {
    return <div className="container my-5 text-center text-danger">{error}</div>;
  }

  if (!pizza) {
    return <div className="container my-5 text-center">No se encontró la pizza</div>;
  }

  return (
    <div className="container my-5">
      <div className="card">
        <div className="row g-0">
          <div className="col-md-6">
            <img 
              src={pizza.img} 
              className="img-fluid rounded-start h-100 w-100" 
              alt={pizza.name}
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div className="col-md-6">
            <div className="card-body p-4">
              <h2 className="card-title text-capitalize mb-3">Pizza {pizza.name}</h2>
              
              <hr />
              
              <p className="card-text">{pizza.desc}</p>
              
              <hr />
              
              <h5 className="mb-3">Ingredientes:</h5>
              <ul className="list-unstyled">
                {}
                {pizza.ingredients && pizza.ingredients.length > 0 ? (
                  pizza.ingredients.map((ingredient, index) => (
                    <li key={index} className="mb-2">
                      🍕 {ingredient}
                    </li>
                  ))
                ) : (
                  <li>No hay ingredientes disponibles</li>
                )}
              </ul>
              
              <hr />
              
              <div className="d-flex justify-content-between align-items-center mt-4">
                <h3 className="mb-0">Precio: ${formatNumber(pizza.price)}</h3>
                <button className="btn btn-dark btn-lg">
                  Añadir 🛒
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pizza;
