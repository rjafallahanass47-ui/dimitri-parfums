
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';

export default function Nav({ panier }) {

    const quantiteTotale = panier.reduce(
        (total, product) => total + product.quantity,
        0
    );

    return (
        <nav className="navbar navbar-expand-lg luxury-navbar">
            <div className="container">

                <Link className="navbar-brand luxury-brand" to="/">
                    DIMITRI <span>PARFUMS</span>
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContent"
                    aria-controls="navbarContent"
                    aria-expanded="false"
                    aria-label="Ouvrir le menu"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarContent">

                    <ul className="navbar-nav mx-auto">
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/" end>
                                Accueil
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/boutique">
                                Boutique
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/nouveautes">
                                Nouveautés
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/apropos">
                                À propos
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/contact">
                                Contact
                            </NavLink>
                        </li>
                    </ul>

                    <Link to="/panier" className="navbar-cart">
                        <ShoppingBag size={18} />

                        <span>Panier</span>

                        {quantiteTotale > 0 && (
                            <span className="cart-count">
                                {quantiteTotale}
                            </span>
                        )}
                    </Link>

                </div>
            </div>
        </nav>
    );
}
