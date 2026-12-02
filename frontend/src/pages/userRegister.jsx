import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import AuthPage from '../components/AuthPage'

const UserRegister = () => {
    const navigate = useNavigate()

    return (
        <AuthPage
            mode="register"
            role="user"
            title="Create your account"
            subtitle="Discover great food near you."
            fields={[
                { label: 'Full name', name: 'fullName', type: 'text', placeholder: 'Name', autoComplete: 'name' },
                { label: 'Email address', name: 'email', type: 'email', placeholder: 'alex@example.com', autoComplete: 'email' },
                { label: 'Password', name: 'password', type: 'password', placeholder: 'At least 8 characters', autoComplete: 'new-password' },
            ]}
            switchText="Already have an account?"
            switchLink="/user/login"
            switchLabel="Sign in"
            onSubmit={async (values) => {
                const response = await axios.post('/api/auth/user/register', values, { withCredentials: true })
                navigate('/')
                return response.data
            }}
        />
    )
}

export default UserRegister
