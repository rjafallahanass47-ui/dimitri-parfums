
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { calculateTotal } from '../data/product.js';

export default function Panier({ panier, setPanier }) {
    const [nom, setNom] = useState('');
    const [telephone, setTelephone] = useState('');
    const [ville, setVille] = useState('');
    const [adresse, setAdresse] = useState('');

    // Modifier la quantité
    const modifierQuantite = (id, changement) => {
        setPanier((ancienPanier) =>
            ancienPanier
                .map((product) =>
                    product.id === id
                        ? {
                            ...product,
                            quantity: Math.max(0, product.quantity + changement)
                        }
                        : product
                )
                .filter((product) => product.quantity > 0)
        );
    };

    // Supprimer un produit
    const supprimerProduit = (id) => {
        setPanier((ancienPanier) =>
            ancienPanier.filter((product) => product.id !== id)
        );
    };

    // Calculer la quantité totale
    const quantiteTotale = panier.reduce(
        (total, product) => total + product.quantity,
        0
    );

    // Calculer le prix selon les offres
    const total = calculateTotal(quantiteTotale);

    // Envoyer la commande sur WhatsApp
    const envoyerCommande = (e) => {
        e.preventDefault();

        if (panier.length === 0) return;

        const numeroWhatsApp = '212635460023';

        const detailsProduits = panier.map((product) =>
            `- ${product.name} (${product.category}) x ${product.quantity} - ${product.volume}`
        ).join('\n');

        let offre = '';

        if (quantiteTotale >= 5) {
            offre = 'Offre 5 parfums ou plus';
        } else if (quantiteTotale >= 3) {
            offre = 'Offre 3 parfums ou plus';
        } else {
            offre = 'Prix unitaire';
        }

        const message = `
NOUVELLE COMMANDE - DIMITRI PARFUMS

INFORMATIONS CLIENT :

Nom : ${nom}
Téléphone : ${telephone}
Ville : ${ville}
Adresse : ${adresse}

PRODUITS :

${detailsProduits}

Quantité totale : ${quantiteTotale} parfums
Offre appliquée : ${offre}
Total produits : ${total} DH

Merci !
        `;

        const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(message)}`;

        window.open(url, '_blank');
    };

    return (
        <main className="panier-page">

            {/* HEADER */}
            <section className="panier-header">
                <div className="container">
                    <span>DIMITRI PARFUMS</span>
                    <h1>Mon Panier</h1>
                    <p>Retrouvez vos fragrances préférées.</p>
                </div>
            </section>

            {/* CONTENU DU PANIER */}
            <section className="panier-content">
                <div className="container">

                    {panier.length === 0 ? (

                        <div className="panier-vide">
                            <h2>Votre panier est vide</h2>
                            <p>
                                Découvrez notre collection de parfums.
                            </p>

                            <Link to="/boutique">
                                Découvrir la boutique
                            </Link>
                        </div>

                    ) : (

                        <div className="row g-5">

                            {/* LISTE DES PRODUITS */}
                            <div className="col-lg-8">

                                {panier.map((product) => (

                                    <div className="panier-item" key={product.id}>

                                        <img
                                            src={product.image}
                                            alt={product.name}
                                        />

                                        <div className="panier-info">
                                            <span>{product.category}</span>
                                            <h5>{product.name}</h5>
                                            <p>{product.volume}</p>
                                            <strong>50 DH / unité</strong>
                                        </div>

                                        <div className="panier-actions">

                                            <div className="quantity-control">

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        modifierQuantite(product.id, -1)
                                                    }
                                                >
                                                    -
                                                </button>

                                                <span>{product.quantity}</span>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        modifierQuantite(product.id, 1)
                                                    }
                                                >
                                                    +
                                                </button>

                                            </div>

                                            <button
                                                type="button"
                                                className="remove-btn"
                                                onClick={() =>
                                                    supprimerProduit(product.id)
                                                }
                                            >
                                                Supprimer
                                            </button>

                                        </div>

                                    </div>

                                ))}

                            </div>

                            {/* RÉSUMÉ DE LA COMMANDE */}
                            <div className="col-lg-4">

                                <div className="panier-summary">

                                    <h3>Résumé de la commande</h3>

                                    <div className="summary-line">
                                        <span>Quantité totale</span>
                                        <strong>{quantiteTotale}</strong>
                                    </div>

                                    <div className="offers-info">
                                        <p>1 parfum : 50 DH</p>
                                        <p>3 parfums : 140 DH</p>
                                        <p>5 parfums : 200 DH</p>
                                    </div>

                                    <div className="summary-total">
                                        <span>Total produits</span>
                                        <strong>{total} DH</strong>
                                    </div>

                                    {/* FORMULAIRE */}
                                    <form
                                        className="checkout-form"
                                        onSubmit={envoyerCommande}
                                    >

                                        <h4>Informations de livraison</h4>

                                        <input
                                            type="text"
                                            placeholder="Nom complet"
                                            value={nom}
                                            onChange={(e) => setNom(e.target.value)}
                                            required
                                        />

                                        <input
                                            type="tel"
                                            placeholder="Numéro de téléphone"
                                            value={telephone}
                                            onChange={(e) => setTelephone(e.target.value)}
                                            pattern="[0-9+\s-]{8,15}"
                                            title="Entrez un numéro de téléphone valide"
                                            required
                                        />

                                        <input
                                            type="text"
                                            placeholder="Ville"
                                            value={ville}
                                            onChange={(e) => setVille(e.target.value)}
                                            required
                                        />

                                        <textarea
                                            placeholder="Adresse de livraison"
                                            value={adresse}
                                            onChange={(e) => setAdresse(e.target.value)}
                                            rows="3"
                                            required
                                        />

                                        <p className="checkout-notice">
                                            Vos coordonnées et votre commande
                                            seront préparées dans WhatsApp.
                                            Vous pourrez vérifier le message
                                            avant de l'envoyer au vendeur.
                                        </p>

                                        <button
                                            type="submit"
                                            className="checkout-btn"
                                        >
                                            Commander sur WhatsApp
                                        </button>

                                    </form>

                                    <p className="delivery-note">
                                        Les frais de livraison seront confirmés
                                        par le vendeur.
                                    </p>

                                </div>

                            </div>

                        </div>

                    )}

                </div>
            </section>

        </main>
    );
}
