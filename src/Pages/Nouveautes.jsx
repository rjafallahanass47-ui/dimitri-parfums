
import { products } from '../data/product.js';
import ProductCard from '../Components/ProductCard.jsx';
import { ArrowUp } from 'lucide-react';

export default function Nouveautes({ onAddToCart }) {

    const produitsHomme = products.filter(
        product => product.category === 'Homme'
    );

    const produitsFemme = products.filter(
        product => product.category === 'Femme'
    );

    return (
        <main className="nouveautes-page">

            {/* HERO */}
            <section className="nouveautes-hero">
                <div className="container">

                    <span className="nouveautes-label">
                        DIMITRI PARFUMS
                    </span>

                    <h1>
                        L'élégance commence
                        <br />
                        <span>par un parfum.</span>
                    </h1>

                    <p>
                        Découvrez nos fragrances pour homme et femme.
                    </p>

                    <a href="#collection-homme">
                        Découvrir la collection
                    </a>

                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="nouveautes-intro">

                <span>NOTRE COLLECTION</span>

                <h2>Des parfums qui vous ressemblent</h2>

                <p>
                    Trouvez la fragrance qui exprime votre personnalité.
                </p>

            </section>

            {/* NAVIGATION */}
            <nav className="nouveautes-navigation">

                <a href="#collection-homme">
                    <span>01</span>
                    Collection Homme
                </a>

                <a href="#collection-femme">
                    <span>02</span>
                    Collection Femme
                </a>

            </nav>

            {/* COLLECTION HOMME */}
            <section
                className="nouveautes-products"
                id="collection-homme"
            >

                <div className="container">

                    <div className="nouveautes-heading">

                        <span>COLLECTION 01</span>

                        <h2>Pour Lui</h2>

                        <p>
                            Des fragrances élégantes et affirmées.
                        </p>

                    </div>

                    <div className="row g-4">

                        {produitsHomme.map(product => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={onAddToCart}
                            />
                        ))}

                    </div>

                </div>

            </section>

            {/* COLLECTION FEMME */}
            <section
                className="nouveautes-products nouveautes-femme"
                id="collection-femme"
            >

                <div className="container">

                    <div className="nouveautes-heading">

                        <span>COLLECTION 02</span>

                        <h2>Pour Elle</h2>

                        <p>
                            Des parfums délicats et inoubliables.
                        </p>

                    </div>

                    <div className="row g-4">

                        {produitsFemme.map(product => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={onAddToCart}
                            />
                        ))}

                    </div>

                </div>

            </section>

            {/* RETOUR EN HAUT */}
            <button
                className="retour-haut"
                onClick={() => window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                })}
                aria-label="Retour en haut"
            >
                <ArrowUp size={20} />
            </button>

        </main>
    );
}
