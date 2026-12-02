import { useState } from 'react'
import { Link } from 'react-router-dom'

const EyeIcon = () => (
    <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
        <circle cx="12" cy="12" r="2.75" />
    </svg>
)

const AuthPage = ({
    mode,
    role,
    title,
    subtitle,
    fields,
    switchText,
    switchLink,
    switchLabel,
    onSubmit,
}) => {
    const isPartner = role === 'food partner'
    const [values, setValues] = useState({})
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [submitting, setSubmitting] = useState(false)

    const submit = async (event) => {
        event.preventDefault()
        setError('')
        setSuccess('')
        setSubmitting(true)

        try {
            const result = await onSubmit(values)
            setSuccess(result?.message || (mode === 'login' ? 'Signed in successfully.' : 'Account created successfully.'))
        } catch (requestError) {
            setError(requestError.response?.data?.message || 'Unable to complete the request.')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <main className="auth-page">
            <section className="auth-card" aria-labelledby="auth-title">
                <Link className="brand" to="/" aria-label="CafeCoffeeDay home">
                    <span className="brand-mark" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                            <path d="M7 3v8M4.5 3v5.5A2.5 2.5 0 0 0 7 11v10M9.5 3v5.5A2.5 2.5 0 0 1 7 11M16 3v18M16 3c3 2.2 3.5 5.3 3.5 8H16" />
                        </svg>
                    </span>
                    <span>CafeCoffeeDay</span>
                </Link>

                <div className="auth-heading">
                    <span className="role-badge">{isPartner ? 'Food partner' : 'User'}</span>
                    <h1 id="auth-title">{title}</h1>
                    <p>{subtitle}</p>
                </div>

                <form className="auth-form" onSubmit={submit}>
                    {fields.map((field) => (
                        <label className="field" key={field.name}>
                            <span>{field.label}</span>
                            <input
                                type={field.type}
                                name={field.name}
                                placeholder={field.placeholder}
                                autoComplete={field.autoComplete}
                                required
                                value={values[field.name] || ''}
                                onChange={(event) => setValues((current) => ({
                                    ...current,
                                    [field.name]: event.target.value,
                                }))}
                            />
                            {field.type === 'password' && (
                                <span className="password-icon"><EyeIcon /></span>
                            )}
                        </label>
                    ))}

                    {mode === 'login' && (
                        <div className="form-options">
                            <label className="remember">
                                <input type="checkbox" />
                                <span>Remember me</span>
                            </label>
                            <a href="#forgot-password">Forgot password?</a>
                        </div>
                    )}

                    {error && <p className="auth-message auth-error" role="alert">{error}</p>}
                    {success && <p className="auth-message auth-success" role="status">{success}</p>}

                    <button className="primary-button" type="submit" disabled={submitting}>
                        {submitting ? 'Please wait...' : (mode === 'login' ? 'Sign in' : 'Create account')}
                    </button>
                </form>

                <p className="auth-switch">
                    {switchText}{' '}
                    <Link to={switchLink}>{switchLabel}</Link>
                </p>

                <div className="role-switch" aria-label="Choose account type">
                    <Link
                        className={!isPartner ? 'active' : ''}
                        to={mode === 'login' ? '/user/login' : '/user/register'}
                    >
                        User
                    </Link>
                    <Link
                        className={isPartner ? 'active' : ''}
                        to={mode === 'login' ? '/food-partner/login' : '/food-partner/register'}
                    >
                        Food partner
                    </Link>
                </div>
            </section>
        </main>
    )
}

export default AuthPage
