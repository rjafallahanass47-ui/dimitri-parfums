
import { useState } from 'react';

export default function Contact() {
    const [form, setForm] = useState({
        nom: '',
        telephone: '',
        sujet: '',
        message: ''
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const envoyerMessage = (e) => {
        e.preventDefault();

        const message = `
Bonjour DIMITRI PARFUMS,

Nom : ${form.nom}
Téléphone : ${form.telephone}
Sujet : ${form.sujet}

Message :
${form.message}
        `;

        window.open(
            `https://wa.me/212635460023?text=${encodeURIComponent(message)}`,
            '_blank'
        );
    };

    return (
        <div className="contact-page">

            {/* HERO */}
            <section className="contact-hero">
                <div className="container">
                    <span>RESTONS EN CONTACT</span>
                    <h1>Parlons de <span>parfum.</span></h1>
                    <p>
                        Une question ou besoin d'informations ?
                        Notre équipe est à votre écoute.
                    </p>
                </div>
            </section>

            {/* CONTACT CONTENT */}
            <section className="contact-section">
                <div className="container">
                    <div className="row g-5">

                        {/* CONTACT INFORMATION */}
                        <div className="col-lg-5">
                            <div className="contact-info">
                                <span className="contact-label">
                                    CONTACTEZ-NOUS
                                </span>

                                <h2>
                                    Nous sommes là pour vous.
                                </h2>

                                <p className="contact-description">
                                    Contactez DIMITRI PARFUMS pour
                                    toute question concernant nos
                                    parfums et nos offres.
                                </p>

                                <div className="contact-item">
                                    <div className="contact-icon">
                                        W
                                    </div>
                                    <div>
                                        <h3>WhatsApp</h3>
                                        <a href="https://wa.me/212635460023"
                                           target="_blank"
                                           rel="noreferrer">
                                            +212 635-460023
                                        </a>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-icon">
                                        @
                                    </div>
                                    <div>
                                        <h3>Instagram</h3>
                                        <a
                                            href="https://www.instagram.com/mou___ni_____r/"
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            @mou___ni_____r
                                        </a>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-icon">
                                        ✦
                                    </div>
                                    <div>
                                        <h3>Notre univers</h3>
                                        <p>
                                            Parfums Homme & Femme
                                        </p>
                                    </div>
                                </div>

                                <div className="contact-socials">
                                    <a
                                        href="https://wa.me/212635460023"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        WhatsApp
                                    </a>

                                    <a
                                        href="https://www.instagram.com/mou___ni_____r/"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        Instagram
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* CONTACT FORM */}
                        <div className="col-lg-7">
                            <div className="contact-form-box">

                                <span className="contact-label">
                                    ENVOYEZ-NOUS UN MESSAGE
                                </span>

                                <h2>Comment pouvons-nous vous aider ?</h2>

                                <form onSubmit={envoyerMessage}>

                                    <div className="row g-3">

                                        <div className="col-md-6">
                                            <label>Votre nom</label>
                                            <input
                                                type="text"
                                                name="nom"
                                                value={form.nom}
                                                onChange={handleChange}
                                                placeholder="Votre nom"
                                                required
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label>Téléphone</label>
                                            <input
                                                type="tel"
                                                name="telephone"
                                                value={form.telephone}
                                                onChange={handleChange}
                                                placeholder="Votre numéro"
                                                required
                                            />
                                        </div>

                                        <div className="col-12">
                                            <label>Sujet</label>
                                            <select
                                                name="sujet"
                                                value={form.sujet}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">
                                                    Choisir un sujet
                                                </option>
                                                <option value="Information sur un parfum">
                                                    Information sur un parfum
                                                </option>
                                                <option value="Question sur les offres">
                                                    Question sur les offres
                                                </option>
                                                <option value="Suivi de commande">
                                                    Suivi de commande
                                                </option>
                                                <option value="Autre demande">
                                                    Autre demande
                                                </option>
                                            </select>
                                        </div>

                                        <div className="col-12">
                                            <label>Votre message</label>
                                            <textarea
                                                name="message"
                                                value={form.message}
                                                onChange={handleChange}
                                                rows="5"
                                                placeholder="Écrivez votre message ici..."
                                                required
                                            ></textarea>
                                        </div>

                                        <div className="col-12">
                                            <button type="submit">
                                                Envoyer via WhatsApp →
                                            </button>
                                        </div>

                                    </div>

                                </form>

                                <p className="contact-privacy">
                                    Votre message sera préparé dans
                                    WhatsApp. Vous pourrez le vérifier
                                    avant de l'envoyer.
                                </p>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* FINAL BANNER */}
            <section className="contact-banner">
                <div className="container">
                    <h2>Votre parfum, votre identité.</h2>
                    <p>
                        DIMITRI PARFUMS — Découvrez votre prochaine fragrance.
                    </p>
                </div>
            </section>

        </div>
    );
}
