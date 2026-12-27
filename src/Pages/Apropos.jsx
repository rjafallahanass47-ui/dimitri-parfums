
import { Link } from 'react-router-dom';
import { Sparkles, Heart, Gift, ShoppingBag } from 'lucide-react';

export default function Apropos() {
    return (
        <div className="apropos-page">

            <section className="apropos-hero">
                <div className="container">
                    <span>DIMITRI PARFUMS</span>
                    <h1>L'élégance a son <span>parfum.</span></h1>
                    <p>
                        Découvrez un univers de fragrances
                        pensé pour révéler votre identité.
                    </p>
                    <Link to="/boutique">Découvrir nos parfums</Link>
                </div>
            </section>

            <section className="apropos-story">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6 d-flex justify-content-center align-items-center">
    <img
        src="/image/perfume-hero1.jpeg"
        alt="Dimitri Parfums"
        className="apropos-image"
    />
</div>

                        <div className="col-lg-6">
                            <span className="apropos-label">
                                NOTRE UNIVERS
                            </span>
                            <h2>Plus qu'un parfum, une signature.</h2>
                            <p>
                                Chez DIMITRI PARFUMS, nous vous invitons
                                à découvrir une sélection de fragrances
                                pour homme et femme.
                            </p>
                            <p>
                                Chaque fragrance est une occasion
                                d'exprimer votre personnalité, votre
                                style et votre élégance.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="apropos-values">
                <div className="container">
                    <div className="apropos-heading">
                        <span>POURQUOI NOUS CHOISIR</span>
                        <h2>L'expérience Dimitri</h2>
                    </div>

                    <div className="row g-4">
                        <div className="col-md-4">
                            <div className="value-card">
                                <Sparkles />
                                <h3>Élégance</h3>
                                <p>
                                    Des fragrances pour accompagner
                                    votre style au quotidien.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="value-card">
                                <Heart />
                                <h3>Pour tous</h3>
                                <p>
                                    Des collections dédiées aux hommes
                                    et aux femmes.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="value-card">
                                <Gift />
                                <h3>Offres avantageuses</h3>
                                <p>
                                    Profitez de nos offres pour composer
                                    votre sélection de parfums.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="apropos-offers">
                <div className="container">
                    <span>NOS OFFRES</span>
                    <h2>Le plaisir de choisir.</h2>

                    <div className="row justify-content-center g-4">
                        <div className="col-md-4">
                            <div className="offer-card">
                                <h3>01 Parfum</h3>
                                <p>50 DH</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="offer-card">
                                <h3>03 Parfums</h3>
                                <p>140 DH</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="offer-card">
                                <h3>05 Parfums</h3>
                                <p>200 DH</p>
                            </div>
                        </div>
                    </div>

                    <p className="offer-note">
                        Tous nos parfums sont en format 50 ml.
                        Possibilité de mélanger les collections Homme et Femme.
                    </p>

                    <Link to="/boutique">Explorer la boutique</Link>
                </div>
            </section>

        </div>
    );
}
