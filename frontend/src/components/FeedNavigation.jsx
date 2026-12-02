import { NavLink } from 'react-router-dom'
import './FeedNavigation.css'

const NavigationIcon = ({ name }) => {
    if (name === 'home') {
        return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" /></svg>
    }

    if (name === 'saved') {
        return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-4-6 4z" /></svg>
    }

    if (name === 'create') {
        return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
    }

    return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4.5 21a7.5 7.5 0 0 1 15 0" /></svg>
}

const FeedNavigation = () => (
    <nav className="feed-navigation" aria-label="Main navigation">
        <NavLink to="/" end className={({ isActive }) => `feed-nav-link${isActive ? ' active' : ''}`}>
            <NavigationIcon name="home" />
            <span>Home</span>
        </NavLink>
        <NavLink to="/saved" className={({ isActive }) => `feed-nav-link${isActive ? ' active' : ''}`}>
            <NavigationIcon name="saved" />
            <span>Saved</span>
        </NavLink>
        <NavLink to="/create-food" className="feed-nav-link">
            <NavigationIcon name="create" />
            <span>Share</span>
        </NavLink>
        <NavLink to="/user/login" className="feed-nav-link">
            <NavigationIcon name="profile" />
            <span>Profile</span>
        </NavLink>
    </nav>
)

export default FeedNavigation
