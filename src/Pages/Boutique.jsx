
import { useState } from 'react';
import { Search, ArrowUpDown, RotateCcw } from 'lucide-react';
import { products } from '../data/product.js';
import ProductCard from '../Components/ProductCard.jsx';

export default function Boutique({ onAddToCart }) {

    const [categorie, setCategorie] = useState('Tous');
    const [recherche, setRecherche] = useState('');
    const [tri, setTri] = useState('default');

    const produitsFiltres = products
        .filter((product) => {
            const matchCategorie =
                categorie === 'Tous' || product.category === categorie;

            const matchRecherche =
                product.name.toLowerCase().includes(recherche.toLowerCase());

            return matchCategorie && matchRecherche;
        })
        .sort((a, b) => {
            if (tri === 'az') return a.name.localeCompare(b.name);
            if (tri === 'za') return b.name.localeCompare(a.name);
            return 0;
        });

    const reinitialiser = () => {
        setCategorie('Tous');
        setRecherche('');
        setTri('default');
    };

    return (
        <main className="boutique-page">

            <section className="boutique-header">
                <div className="container">
                    <span>DISCOVER YOUR FRAGRANCE</span>
                    <h1>Notre Boutique</h1>
                    <p>
                        Explorez notre collection de parfums
                        pour homme et femme.
                    </p>
                </div>
            </section>

            <section className="boutique-products">
                <div className="container">

                    {/* RECHERCHE */}
                    <div className="boutique-search">
                        <Search size={20} />
                        <input
                            type="text"
                            placeholder="Rechercher un parfum..."
                            value={recherche}
                            onChange={(e) => setRecherche(e.target.value)}
                        />
                    </div>

                    {/* FILTRES */}
                    <div className="boutique-filters">
                        {['Tous', 'Homme', 'Femme'].map((cat) => (
                            <button
                                key={cat}
                                className={categorie === cat ? 'active' : ''}
                                onClick={() => setCategorie(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* TRI ET RESULTATS */}
                    <div className="boutique-toolbar">

                        <p>
                            {produitsFiltres.length} parfum(s) trouvé(s)
                        </p>

                        <div className="boutique-sort">
                            <ArrowUpDown size={17} />

                            <select
                                value={tri}
                                onChange={(e) => setTri(e.target.value)}
                            >
                                <option value="default">Ordre par défaut</option>
                                <option value="az">Nom : A à Z</option>
                                <option value="za">Nom : Z à A</option>
                            </select>
                        </div>

                        <button
                            className="boutique-reset"
                            onClick={reinitialiser}
                        >
                            <RotateCcw size={15} />
                            Réinitialiser
                        </button>

                    </div>

                    {/* PRODUITS */}
                    {produitsFiltres.length > 0 ? (

                        <div className="row g-4">
                            {produitsFiltres.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    onAddToCart={onAddToCart}
                                />
                            ))}
                        </div>

                    ) : (

                        <div className="boutique-empty">
                            <h3>Aucun parfum trouvé</h3>
                            <p>
                                Essayez un autre nom ou changez de catégorie.
                            </p>
                            <button onClick={reinitialiser}>
                                Voir tous les parfums
                            </button>
                        </div>

                    )}

                </div>
            </section>

        </main>
    );
}
