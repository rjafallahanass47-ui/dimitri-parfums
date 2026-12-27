
import { Link } from 'react-router-dom';
import { products } from '../data/product';
import ProductCard from '../Components/ProductCard';


export default function Accueil({onAddToCart }) {
    return (
        <div className="accueil">

            <section className="hero-section">
                <div className="container">
                    <div className="row align-items-center">

                        <div className="col-lg-6 hero-content">

                            <span className="hero-label">
                                DIMITRI PARFUMS — COLLECTION
                            </span>

                            <h1>
                                YOUR SCENT.
                                <br />
                                YOUR <span>IDENTITY.</span>
                            </h1>

                            <p>
                                Découvrez une sélection exclusive de parfums
                                pour homme et femme. Des fragrances uniques
                                qui reflètent votre personnalité.
                            </p>

                            <div className="hero-buttons">
                                <Link to="/boutique" className="hero-btn">
                                    Découvrir la boutique
                                </Link>

                                <Link to="/apropos" className="hero-link">
                                    En savoir plus →
                                </Link>
                            </div>

                        </div>

                        <div className="col-lg-5 hero-image">
                            <img
                                src="/image/perfume-hero1.jpeg"
                                alt="Collection de parfums Dimitri"
                                
                            />
                        </div>

                    </div>
                </div>
            </section>

{/* COLLECTIONS SECTION */}

<section className="collections-section">

    <div className="container">

        <div className="collections-heading">
            <span>EXPLORE OUR WORLD</span>
            <h2>Nos Collections</h2>
            <p>
                Deux univers, une seule signature.
                Trouvez la fragrance qui vous correspond.
            </p>
        </div>

        <div className="row g-4">

            <div className="col-md-6">
                <div className="collection-card">

                    <img
                        src="/image/parfum-homme.webp"
                        alt="Collection parfums homme"
                    />

                    <div className="collection-overlay">
                        <span>COLLECTION 01</span>
                        <h3>Pour Homme</h3>
                        <p>Force, caractère et distinction.</p>

                        <Link to="/boutique">
                            Découvrir la collection →
                        </Link>
                    </div>

                </div>
            </div>

            <div className="col-md-6">
                <div className="collection-card">

                    <img
                        src="/image/parfum-femme.jpg"
                        alt="Collection parfums femme"
                    />

                    <div className="collection-overlay">
                        <span>COLLECTION 02</span>
                        <h3>Pour Femme</h3>
                        <p>Élégance, charme et raffinement.</p>

                        <Link to="/boutique">
                            Découvrir la collection →
                        </Link>
                    </div>

                </div>
            </div>

        </div>

    </div>

</section>



<section className="products-section">
    <div className="container">

        <div className="products-heading">
            <span>OUR SELECTION</span>
            <h2>Nos Parfums</h2>
            <p>Découvrez nos fragrances pour homme et femme.</p>
        </div>

        <div className="row g-4">
            {products.map((product) => (
                <ProductCard
    key={product.id}
    product={product}
    onAddToCart={onAddToCart}
/>
            ))}
        </div>

    </div>
</section>




        </div>
    );
}
