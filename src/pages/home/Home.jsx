import { useState, useEffect } from 'react';
import Header from '../../components/header/Header';
import CardPizza from '../../components/cardpizza/CardPizza';

const Home = () => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5001/api/pizzas')
      .then(response => response.json())
      .then(data => {
        setPizzas(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error al cargar las pizzas:', error);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Header />
      <div className="container my-5">
        {loading ? (
          <div className="text-center">
            <p>Cargando pizzas...</p>
          </div>
        ) : (
          <div className="row g-4">
            {}
            {pizzas && pizzas.length > 0 ? (
              pizzas.map((pizza) => (
                <div className="col-md-4" key={pizza.id}>
                  <CardPizza
                    id={pizza.id}
                    name={pizza.name}
                    price={pizza.price}
                    ingredients={pizza.ingredients}
                    img={pizza.img}
                  />
                </div>
              ))
            ) : (
              <div className="col-12 text-center">
                <p>No hay pizzas disponibles</p>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Home;
