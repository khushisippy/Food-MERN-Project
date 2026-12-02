import axios from 'axios'
import { useNavigate } from 'react-router-dom';
    import AuthPage from '../components/AuthPage'

    const FoodPartnerRegister = () => {
    const navigate = useNavigate();

        return (
            <AuthPage
                mode="register"
                role="food partner"
                title="Partner with CafeCoffeeDay"
                subtitle="Create your restaurant account."
                fields={[
                    { label: 'Restaurant name', name: 'name', type: 'text', placeholder: 'The Green Table', autoComplete: 'organization' },
                    { label: 'Contact name', name: 'contactName', type: 'text', placeholder: 'Alex Morgan', autoComplete: 'name' },
                    { label: 'Email address', name: 'email', type: 'email', placeholder: 'hello@restaurant.com', autoComplete: 'email' },
                    { label: 'Phone number', name: 'phone', type: 'tel', placeholder: '+1 555 000 1234', autoComplete: 'tel' },
                    { label: 'Address', name: 'address', type: 'text', placeholder: '123 Market Street', autoComplete: 'street-address' },
                    { label: 'Password', name: 'password', type: 'password', placeholder: 'At least 8 characters', autoComplete: 'new-password' },
                ]}
                switchText="Already a partner?"
                switchLink="/food-partner/login"
                switchLabel="Sign in"
                onSubmit={async (values) => {
                    const response = await axios.post('/api/auth/food-partner/register', values, { withCredentials: true })
                    navigate('/food-partner/profile')
                    return response.data
                }}
            />
        )
    }

    export default FoodPartnerRegister
