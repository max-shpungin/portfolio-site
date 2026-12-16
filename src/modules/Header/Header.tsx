import { useState, MouseEvent } from "react";
import { Link } from "react-router-dom";

import ContactForm from "../Forms/ContactForm";
import ModalForm from "../Modals/ModalForm/ModalForm";

import "./Header.css";

/**
 * props:
 * state:
 */

function Header() {
    const [showModal, setShowModal] = useState(false);

    const handleOpen = (event: MouseEvent) => {
        event.preventDefault();
        setShowModal(true);
    };

    const handleClose = (event: MouseEvent) => {
        event.preventDefault();
        setShowModal(false);
    };

    const handleSuccess = () => {
        setShowModal(false);
    };

    return (
        <div className="Header mb-4">
            <div className="accent-bar bg-yellow-500">
                <span className="fs-4"></span>
            </div>
            <div className="nav-container">
                <nav className="navLinks" aria-label="Primary navigation">
                    <Link className="navinavi-link" to="/">
                        home
                    </Link>
                    <Link className="navinavi-link" to="/case-study-envoy">
                        envoy case study
                    </Link>
                    <Link className="navinavi-link" to="/#experience">
                        experience
                    </Link>
                </nav>
                <button className="contact" onClick={handleOpen}>
                    <span className="contact-text">
                        <strong>Contact Me</strong>
                    </span>
                </button>
            </div>
            <ModalForm
                form={
                    <ContactForm
                        handleSuccess={handleSuccess}
                        name="contact-header"
                    />
                }
                showModal={showModal}
                handleClose={handleClose}
            />
        </div>
    );
}

export default Header;
