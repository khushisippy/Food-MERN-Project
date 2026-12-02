import { Link } from 'react-router-dom'

const choosingRegister = () => (
    <main className="auth-page">
        <section className="auth-card" aria-labelledby="register-choice-title">
            <Link className="brand" to="/" aria-label="CafeCoffeeDay home">
                <span className="brand-mark" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                        <path d="M7 3v8M4.5 3v5.5A2.5 2.5 0 0 0 7 11v10M9.5 3v5.5A2.5 2.5 0 0 1 7 11M16 3v18M16 3c3 2.2 3.5 5.3 3.5 8H16" />
                    </svg>
                </span>
                <span>CafeCoffeeDay</span>
            </Link>

            <div className="auth-heading">
                <h1 id="register-choice-title">Choose account type</h1>
                <p>Join CafeCoffeeDay as a customer or restaurant partner.</p>
            </div>

            <div className="auth-form">
                <Link className="primary-button choice-button" to="/user/register">Register as a user</Link>
                <Link className="primary-button choice-button partner-choice" to="/food-partner/register">Register as a food partner</Link>
            </div>
        </section>
    </main>
)

export default choosingRegister
