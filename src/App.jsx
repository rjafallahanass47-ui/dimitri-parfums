
import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';

import Footer from './Components/Footer';
import Nav from './Components/Nav';

import Accueil from './Pages/Accueil';
import Boutique from './Pages/Boutique';
import Nouveautes from './Pages/Nouveautes';
import Apropos from './Pages/Apropos';
import Contact from './Pages/Contact';
import Panier from './Pages/Panier';

export default function App() {
    const [panier, setPanier] = useState([]);

    const ajouterAuPanier = (product) => {
        setPanier((ancienPanier) => {
            const existe = ancienPanier.find(
                (p) => p.id === product.id
            );

            if (existe) {
                return ancienPanier.map((p) =>
                    p.id === product.id
                        ? { ...p, quantity: p.quantity + 1 }
                        : p
                );
            }

            return [...ancienPanier, { ...product, quantity: 1 }];
        });
    };

    return (
        <>
            <Nav panier={panier} />

            <Routes>
                <Route
                    path="/"
                    element={<Accueil onAddToCart={ajouterAuPanier} />}
                />

                <Route
                    path="/boutique"
                    element={<Boutique onAddToCart={ajouterAuPanier} />}
                />

                <Route
                    path="/nouveautes"
                    element={<Nouveautes onAddToCart={ajouterAuPanier} />}
                />

                <Route path="/apropos" element={<Apropos />} />

                <Route path="/contact" element={<Contact />} />

                <Route
                    path="/panier"
                    element={
                        <Panier
                            panier={panier}
                            setPanier={setPanier}
                        />
                    }
                />
            </Routes>

            <Footer />
        </>
    );
}
