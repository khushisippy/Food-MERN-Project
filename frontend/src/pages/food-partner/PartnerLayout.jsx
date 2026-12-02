import { Link } from 'react-router-dom'

const PartnerLayout = ({ active, title, subtitle, children }) => {
    return (
        <main className="partner-layout">
            <aside className="partner-sidebar">
                <Link className="brand" to="/" aria-label="CafeCoffeeDay home">
                    <span className="brand-mark" aria-hidden="true">C</span>
                    <span>CafeCoffeeDay</span>
                </Link>

                <nav className="partner-nav" aria-label="Food partner navigation">
                    <Link className={active === 'profile' ? 'active' : ''} to="/food-partner/profile">
                        Partner profile
                    </Link>
                    <Link className={active === 'create' ? 'active' : ''} to="/create-food">
                        Add food
                    </Link>
                </nav>
            </aside>

            <section className="partner-layout-main">
                <header className="partner-layout-heading">
                    <span className="role-badge">Food partner</span>
                    <h1>{title}</h1>
                    {subtitle && <p>{subtitle}</p>}
                </header>
                {children}
            </section>
        </main>
    )
}

export default PartnerLayout
