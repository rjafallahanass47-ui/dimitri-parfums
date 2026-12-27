
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">

                <div className="row g-5 footer-main">

                    <div className="col-lg-4 col-md-6">
                        <h2 className="footer-logo">
                            DIMITRI <span>PARFUMS</span>
                        </h2>

                        <p className="footer-description">
                            Découvrez un univers de fragrances
                            pour homme et femme. Votre parfum,
                            votre identité, votre signature.
                        </p>

                       
<div className="footer-socials">

    <a
        href="https://www.instagram.com/mou___ni_____r/"
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
    >
        <svg viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="5"
                stroke="currentColor" strokeWidth="2" />
            <circle cx="12" cy="12" r="4"
                stroke="currentColor" strokeWidth="2" />
            <circle cx="17.5" cy="6.5" r="1"
                fill="currentColor" />
        </svg>
    </a>

    <a
        href="https://wa.me/212635460023"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
    >
        <svg viewBox="0 0 24 24" fill="none">
            <path
                d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.5-4.7a8.5 8.5 0 1 1 16-4.1Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
            />
            <path
                d="M8.5 8.2c.3-.6.6-.6 1-.6h.4c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .4-.2 1.2-.7 1.6-.5.4-1.1.6-1.8.5-1.1-.2-2.4-.8-3.8-2.1-1.2-1.1-2-2.5-2.2-3.5-.2-.9.1-1.7.4-2.3Z"
                fill="currentColor"
            />
        </svg>
    </a>

</div>
</div>

                </div>

                <div className="footer-offers">
                    <span>OFFRES DIMITRI PARFUMS</span>

                    <div className="footer-prices">
                        <p>1 Parfum <strong>50 DH</strong></p>
                        <p>3 Parfums <strong>140 DH</strong></p>
                        <p>5 Parfums <strong>200 DH</strong></p>
                    </div>

                    <small>
                        Tous nos parfums sont en format 50 ml.
                    </small>
                </div>

                <div className="footer-bottom">
                    <p>
                        © {new Date().getFullYear()} DIMITRI PARFUMS.
                        Tous droits réservés.
                    </p>

                    <a
                        href="#root"
                        className="footer-top"
                    >
                        Retour en haut ↑
                    </a>
                </div>

            </div>
        </footer>
    );
}
