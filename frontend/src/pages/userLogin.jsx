import axios from 'axios'
import AuthPage from '../components/AuthPage'
import { useNavigate } from 'react-router-dom'

const UserLogin = () => {
    const navigate = useNavigate();

    return (
        <AuthPage
            mode="login"
            role="user"
            title="Welcome back"
            subtitle="Sign in to continue to CafeCoffeeDay."
            fields={[
                { label: 'Email address', name: 'email', type: 'email', placeholder: 'alex@example.com', autoComplete: 'email' },
                { label: 'Password', name: 'password', type: 'password', placeholder: 'Enter your password', autoComplete: 'current-password' },
            ]}
            switchText="New to CafeCoffeeDay?"
            switchLink="/register"
            switchLabel="Create account"
            onSubmit={async (values) => {
                const response = await axios.post('/api/auth/user/login', values, { withCredentials: true })
                navigate('/')
                return response.data
            }}
        />
    )
}

export default UserLogin
