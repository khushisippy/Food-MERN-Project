import { useEffect, useState } from 'react'
import axios from 'axios'
import FeedNavigation from '../../components/FeedNavigation'
import { getSavedFoodIds, toggleSavedFood } from '../../utils/feedStorage'
import './Saved.css'

const Saved = () => {
    const [foodItems, setFoodItems] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        let isMounted = true

        const loadSavedFoods = async () => {
            try {
                const savedIds = getSavedFoodIds()
                if (savedIds.length === 0) {
                    if (isMounted) setFoodItems([])
                    return
                }

                const response = await axios.get('/api/food', { withCredentials: true })
                if (isMounted) {
                    setFoodItems((response.data.foodItems || []).filter((item) => savedIds.includes(item._id)))
                }
            } catch (requestError) {
                if (isMounted) {
                    setError(requestError.response?.data?.message || 'Unable to load saved food videos.')
                }
            } finally {
                if (isMounted) setLoading(false)
            }
        }

        loadSavedFoods()
        return () => {
            isMounted = false
        }
    }, [])

    const removeSavedFood = (foodId) => {
        toggleSavedFood(foodId)
        setFoodItems((items) => items.filter((item) => item._id !== foodId))
    }

    return (
        <main className="saved-page">
            <header className="saved-header">
                <div>
                    <p className="saved-eyebrow">YOUR COLLECTION</p>
                    <h1>Saved bites</h1>
                    <p className="saved-subtitle">The food spots you want to come back to.</p>
                </div>
                <span className="saved-count">{foodItems.length} saved</span>
            </header>

            {loading ? (
                <p className="saved-message" aria-live="polite">Loading your saved food...</p>
            ) : error ? (
                <p className="saved-message" role="alert">{error}</p>
            ) : foodItems.length === 0 ? (
                <section className="saved-empty">
                    <span className="saved-empty-icon" aria-hidden="true">♡</span>
                    <h2>Nothing saved yet</h2>
                    <p>Tap the bookmark on a food video and it will be waiting here.</p>
                </section>
            ) : (
                <section className="saved-grid" aria-label="Saved food videos">
                    {foodItems.map((item) => (
                        <article className="saved-card" key={item._id}>
                            <video src={item.video} muted loop playsInline controls preload="metadata" />
                            <div className="saved-card-shade" aria-hidden="true" />
                            <button
                                className="saved-remove"
                                type="button"
                                onClick={() => removeSavedFood(item._id)}
                                aria-label={`Remove ${item.name} from saved`}
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-4-6 4z" /></svg>
                            </button>
                            <div className="saved-card-copy">
                                <p>{item.foodPartner?.name || 'Local store'}</p>
                                <h2>{item.description || item.name}</h2>
                            </div>
                        </article>
                    ))}
                </section>
            )}

            <FeedNavigation />
        </main>
    )
}

export default Saved
