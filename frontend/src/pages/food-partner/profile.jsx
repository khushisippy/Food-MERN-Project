import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom'
import PartnerLayout from './PartnerLayout'

const Profile = () => {
    const { id } = useParams()
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [errorStatus, setErrorStatus] = useState(null)
    const [retryCount, setRetryCount] = useState(0)

    useEffect(() => {
        let active = true

        const loadProfile = async () => {
            try {
                const response = await axios.get(
                    id ? `/api/food/partner/${id}` : '/api/food/partner/me',
                    { withCredentials: true }
                )
                if (active) setProfile(response.data)
            } catch (requestError) {
                if (active) {
                    setErrorStatus(requestError.response?.status || null)
                    setError(
                        requestError.response?.data?.message
                        || (requestError.request
                            ? 'Cannot reach the backend. Start it with "npm start" in the backend folder, then retry.'
                            : 'Unable to load the partner profile.')
                    )
                }
            } finally {
                if (active) setLoading(false)
            }
        }

        loadProfile()
        return () => {
            active = false
        }
    }, [id, retryCount])

    if (loading) {
        return <PartnerLayout active="profile" title="Loading partner profile"><div className="profile-status">Loading profile...</div></PartnerLayout>
    }

    if (error) {
        return (
            <PartnerLayout active="profile" title="Partner profile">
            <div className="profile-status">
                <p role="alert">{error}</p>
                {errorStatus === 401
                    ? <Link className="profile-create-link" to="/food-partner/login">Partner sign in</Link>
                    : (
                        <button
                            className="profile-create-link"
                            type="button"
                            onClick={() => {
                                setLoading(true)
                                setError('')
                                setRetryCount((count) => count + 1)
                            }}
                        >
                            Retry
                        </button>
                    )}
            </div>
            </PartnerLayout>
        )
    }

    const partner = profile?.foodPartner
    const foodItems = profile?.foodItems || []
    return (
        <PartnerLayout
            active="profile"
            title={partner?.name || 'Food partner'}
            subtitle={partner?.address}
        >
            <section className="partner-profile-summary" aria-labelledby="partner-name">
                <img
                    className="partner-avatar"
                    src="/partner-profile.jpg"
                    alt={`${partner?.name || 'Food partner'} profile`}
                />
                <div className="partner-summary-copy">
                    <div className="partner-stats" aria-label="Partner statistics">
                        <div><strong>{foodItems.length}</strong><span>Meals</span></div>
                        <div><strong>0</strong><span>Followers</span></div>
                        <div><strong>0</strong><span>Following</span></div>
                    </div>
                </div>
            </section>

            <section className="partner-foods" aria-label="Published food videos">
                <div className="partner-foods-heading">
                    <h2>Published meals</h2>
                    <span>{foodItems.length} {foodItems.length === 1 ? 'video' : 'videos'}</span>
                </div>

                {foodItems.length === 0 ? (
                    <div className="partner-empty">
                        <p>No meals published yet.</p>
                        {!id && <Link className="profile-create-link" to="/create-food">Publish your first meal</Link>}
                    </div>
                ) : (
                    <div className="partner-food-grid">
                        {foodItems.map((item) => (
                            <article className="partner-food-card" key={item._id}>
                                <video
                                    src={item.video}
                                    muted
                                    loop
                                    playsInline
                                    preload="metadata"
                                    aria-label={`${item.name} food video`}
                                />
                                <div className="partner-food-shade" aria-hidden="true" />
                                <div className="partner-food-copy">
                                    <h3>{item.name}</h3>
                                    {item.description && <p>{item.description}</p>}
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </PartnerLayout>
    )
}

export default Profile