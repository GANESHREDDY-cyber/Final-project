import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';

const plants = [
  // Succulents & Cacti
  { name: 'Echeveria',     category: 'Succulents & Cacti',    price: 9.99,  image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Simple_Succulent.jpg/320px-Simple_Succulent.jpg',      description: 'Rosette-shaped succulent, very low maintenance.' },
  { name: 'Aloe Vera',     category: 'Succulents & Cacti',    price: 12.99, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Aloe_vera_flower_inset.png/320px-Aloe_vera_flower_inset.png', description: 'Soothing gel plant, thrives in bright light.' },
  { name: 'Jade Plant',    category: 'Succulents & Cacti',    price: 14.99, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Crassula_ovata.jpg/320px-Crassula_ovata.jpg',              description: 'Symbol of good luck, easy to grow.' },
  { name: 'Barrel Cactus', category: 'Succulents & Cacti',    price: 11.99, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Ferocactus_wislizeni_1.jpg/320px-Ferocactus_wislizeni_1.jpg', description: 'Classic round cactus, drought tolerant.' },
  { name: 'Haworthia',     category: 'Succulents & Cacti',    price: 8.99,  image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Haworthia_attenuata1.jpg/320px-Haworthia_attenuata1.jpg',    description: 'Compact succulent, perfect for small spaces.' },
  { name: 'Sedum',         category: 'Succulents & Cacti',    price: 7.99,  image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Sedum_spurium_Dragon%27s_Blood.jpg/320px-Sedum_spurium_Dragon%27s_Blood.jpg', description: 'Colorful ground cover succulent.' },
  // Tropical Plants
  { name: 'Monstera',         category: 'Tropical Plants', price: 24.99, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Monstera_deliciosa3.jpg/320px-Monstera_deliciosa3.jpg',          description: 'Iconic split leaves, a bold statement plant.' },
  { name: 'Bird of Paradise', category: 'Tropical Plants', price: 34.99, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Strelitzia_reginae_Kirstenbosch.jpg/320px-Strelitzia_reginae_Kirstenbosch.jpg', description: 'Dramatic tropical foliage.' },
  { name: 'Pothos',           category: 'Tropical Plants', price: 10.99, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Epipremnum_aureum_31082012.jpg/320px-Epipremnum_aureum_31082012.jpg', description: 'Trailing vine, nearly impossible to kill.' },
  { name: 'Peace Lily',       category: 'Tropical Plants', price: 15.99, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Spathiphyllum_cochlearispathum_RTBG.jpg/320px-Spathiphyllum_cochlearispathum_RTBG.jpg', description: 'Elegant white blooms, low light tolerant.' },
  { name: 'Philodendron',     category: 'Tropical Plants', price: 18.99, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Philodendron_hederaceum.jpg/320px-Philodendron_hederaceum.jpg',  description: 'Heart-shaped leaves, fast grower.' },
  { name: 'Calathea',         category: 'Tropical Plants', price: 19.99, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Calathea_ornata1.jpg/320px-Calathea_ornata1.jpg',                description: 'Stunning patterned leaves.' },
  // Air-Purifying Plants
  { name: 'Snake Plant',  category: 'Air-Purifying Plants', price: 16.99, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Snake_Plant_%28Sansevieria_trifasciata_%27Laurentii%27%29.jpg/320px-Snake_Plant_%28Sansevieria_trifasciata_%27Laurentii%27%29.jpg', description: 'Top air purifier, thrives on neglect.' },
  { name: 'Spider Plant', category: 'Air-Purifying Plants', price: 9.99,  image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Chlorophytum_comosum_-_Spider_Plant.jpg/320px-Chlorophytum_comosum_-_Spider_Plant.jpg', description: 'Removes toxins, produces baby plants.' },
  { name: 'ZZ Plant',     category: 'Air-Purifying Plants', price: 21.99, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/thirty/Zamioculcas_zamiifolia_2.jpg/320px-Zamioculcas_zamiifolia_2.jpg', description: 'Glossy leaves, extremely drought tolerant.' },
  { name: 'Rubber Plant', category: 'Air-Purifying Plants', price: 22.99, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Ficus_elastica_-_Rubber_Plant.jpg/320px-Ficus_elastica_-_Rubber_Plant.jpg', description: 'Bold dark leaves, great air cleaner.' },
  { name: 'Boston Fern',  category: 'Air-Purifying Plants', price: 13.99, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Boston_fern_Nephrolepis_exaltata.jpg/320px-Boston_fern_Nephrolepis_exaltata.jpg', description: 'Lush fronds, loves humidity.' },
  { name: 'Bamboo Palm',  category: 'Air-Purifying Plants', price: 27.99, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Chamaedorea_seifrizii.jpg/320px-Chamaedorea_seifrizii.jpg', description: 'Elegant palm, excellent air purifier.' },
];

const categories = ['Succulents & Cacti', 'Tropical Plants', 'Air-Purifying Plants'];

function ProductList({ onNavigateCart }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const [addedItems, setAddedItems] = useState({});

  const isInCart = (name) => cartItems.some(item => item.name === name);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedItems(prev => ({ ...prev, [plant.name]: true }));
  };

  return (
    <div className="product-list-page">
      <h1>Our House Plants</h1>
      {categories.map(category => (
        <div className="category-section" key={category}>
          <h2>{category}</h2>
          <div className="products-grid">
            {plants
              .filter(p => p.category === category)
              .map(plant => (
                <div className="product-card" key={plant.name}>
                  <img src={plant.image} alt={plant.name} onError={e => { e.target.style.display = 'none'; }} />
                  <h3>{plant.name}</h3>
                  <p>{plant.description}</p>
                  <p className="price">${plant.price.toFixed(2)}</p>
                  <button
                    className="add-to-cart-btn"
                    onClick={() => handleAddToCart(plant)}
                    disabled={isInCart(plant.name) || addedItems[plant.name]}
                  >
                    {isInCart(plant.name) || addedItems[plant.name] ? '✔ Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
