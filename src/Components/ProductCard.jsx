
import { useState } from 'react';
import { ShoppingBag, Check } from 'lucide-react';

export default function ProductCard({ product, onAddToCart }) {
    const [ajoute, setAjoute] = useState(false);

    const handleAddToCart = () => {
        onAddToCart(product);
        setAjoute(true);

        setTimeout(() => {
            setAjoute(false);
        }, 1500);
    };

    return (
        <div className="col-6 col-md-4 col-lg-3">
            <div className="product-card">

                <div className="product-image">
                    <img src={product.image} alt={product.name} />
                </div>

                <div className="product-info">
                    <span className="product-category">
                        {product.category}
                    </span>

                    <h5>{product.name}</h5>
                    <p>{product.volume}</p>

                    <span className="product-price">50 DH</span>

                    <button
                        className={`add-cart-btn ${ajoute ? 'added' : ''}`}
                        onClick={handleAddToCart}
                    >
                        {ajoute ? (
                            <>
                                <Check size={17} />
                                Ajouté au panier
                            </>
                        ) : (
                            <>
                                <ShoppingBag size={17} />
                                Ajouter au panier
                            </>
                        )}
                    </button>

                </div>
            </div>
        </div>
    );
}
