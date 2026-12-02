import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import AuthPage from '../components/AuthPage'

const FoodPartnerLogin = () => {
    const navigate = useNavigate();

    return (
        <AuthPage
            mode="login"
            role="food partner"
            title="Partner sign in"
            subtitle="Manage your restaurant on CafeCoffeeDay."
            fields={[
                { label: 'Email address', name: 'email', type: 'email', placeholder: 'hello@restaurant.com', autoComplete: 'email' },
                { label: 'Password', name: 'password', type: 'password', placeholder: 'Enter your password', autoComplete: 'current-password' },
            ]}
            switchText="Want to become a partner?"
            switchLink="/food-partner/register"
            switchLabel="Register"
            onSubmit={async (values) => {
                const response = await axios.post('/api/auth/food-partner/login', values, { withCredentials: true })
                navigate('/food-partner/profile')
                return response.data
            }}
        />
    )
}

export default FoodPartnerLogin
