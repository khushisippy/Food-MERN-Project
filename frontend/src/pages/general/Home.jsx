import { useEffect, useRef, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import FeedNavigation from '../../components/FeedNavigation'
import { getSavedFoodIds, toggleSavedFood } from '../../utils/feedStorage'
import './Home.css'

const localFoodItems = [
    {
        _id: 'local-food-third',
        name: 'Food reel three',
        description: 'Fresh food selection',
        video: '/food-third.mp4',
        foodPartner: { name: 'Local store' },
    },
    {
        _id: 'local-food-fourth',
        name: 'Food reel four',
        description: 'Fresh food selection',
        video: '/food-fourth.mp4',
        foodPartner: { name: 'Local store' },
    },
    {
        _id: 'local-food-fifth',
        name: 'Food reel five',
        description: 'Freshly made bowl',
        video: '/food-fifth.mp4',
        foodPartner: { name: 'Local store' },
    },
]

const Home = () => {
    const feedRef = useRef(null)
    const [foodItems, setFoodItems] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [playbackErrors, setPlaybackErrors] = useState({})
    const [playingVideos, setPlayingVideos] = useState({})
    const [likedItems, setLikedItems] = useState({})
    const [savedItems, setSavedItems] = useState(() => getSavedFoodIds())
    const [activeComments, setActiveComments] = useState('')

    useEffect(() => {
        let isMounted = true

        const loadFoodItems = async () => {
            try {
                const response = await axios.get('/api/food', { withCredentials: true })
                if (isMounted) {
                    const apiItems = response.data.foodItems || []
                    setFoodItems([...apiItems, ...localFoodItems])
                }
            } catch (requestError) {
                if (isMounted) {
                    if (requestError.response?.status !== 401) {
                        setFoodItems(localFoodItems)
                    } else {
                        setError(requestError.response?.data?.message || 'Unable to load food videos.')
                    }
                }
            } finally {
                if (isMounted) {
                    setLoading(false)
                }
            }
        }

        loadFoodItems()
        return () => {
            isMounted = false
        }
    }, [])

    useEffect(() => {
        const feed = feedRef.current
        if (!feed || foodItems.length === 0) return undefined

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                const video = entry.target.querySelector('video')
                const index = Number(entry.target.dataset.index)

                if (entry.isIntersecting) {
                    if (video) {
                        video.play().catch(() => {
                            setPlaybackErrors((current) => ({ ...current, [index]: true }))
                        })
                    }
                } else if (video) {
                    video.pause()
                }
            })
        }, { root: feed, threshold: 0.65 })

        feed.querySelectorAll('.reel-card').forEach((card) => observer.observe(card))
        return () => observer.disconnect()
    }, [foodItems])

    const togglePlayback = async (index) => {
        const video = feedRef.current?.querySelector(`[data-index="${index}"] video`)
        if (!video) return

        if (video.paused) {
            try {
                await video.play()
                setPlaybackErrors((current) => ({ ...current, [index]: false }))
            } catch {
                setPlaybackErrors((current) => ({ ...current, [index]: true }))
            }
        } else {
            video.pause()
        }
    }

    if (loading) {
        return (
            <main className="reels-page reels-status" aria-live="polite">
                Loading food videos...
                <FeedNavigation />
            </main>
        )
    }

    if (error) {
        return (
            <main className="reels-page reels-status">
                <p role="alert">{error}</p>
                <FeedNavigation />
            </main>
        )
    }

    if (foodItems.length === 0) {
        return (
            <main className="reels-page">
                <article className="reel-card reel-fallback-card">
                    <video
                        className="reel-video"
                        src="/food-showcase.mp4"
                        muted
                        loop
                        playsInline
                        autoPlay
                        preload="auto"
                        aria-label="Food showcase video"
                    />
                    <div className="reel-shade" aria-hidden="true" />
                    <div className="reel-topline">
                        <Link className="reel-brand" to="/" aria-label="CafeCoffeeDay home">
                            <span className="reel-brand-mark" aria-hidden="true">C</span>
                            CafeCoffeeDay
                        </Link>
                    </div>
                    <div className="reel-overlay">
                        <div className="reel-copy">
                            <p className="reel-store-name">A little something delicious</p>
                            <p className="reel-description">Food videos from local spots will appear here.</p>
                        </div>
                    </div>
                </article>
                <FeedNavigation />
            </main>
        )
    }

    return (
        <main className="reels-page">
            <div className="reels-feed" ref={feedRef} aria-label="Food video feed">
                {foodItems.map((item, index) => {
                    const store = item.foodPartner
                    const storeName = store?.name || 'Local store'
                    const mapQuery = [storeName, store?.address].filter(Boolean).join(' ')
                    const storeUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`
                    const description = item.description || item.name
                    const foodId = item._id || `${item.name}-${index}`
                    const videoSource = item._id?.startsWith('local-food')
                        ? item.video
                        : index === 1
                            ? '/food-showcase.mp4'
                            : index === 2
                                ? '/food-third.mp4'
                                : item.video
                    const isLiked = Boolean(likedItems[foodId])
                    const isSaved = savedItems.includes(foodId)

                    return (
                        <article className="reel-card" data-index={index} key={foodId}>
                            <video
                                className="reel-video"
                                src={videoSource}
                                muted
                                loop
                                playsInline
                                preload={index === 0 ? 'auto' : 'metadata'}
                                aria-label={`${item.name} food video`}
                                onPlay={() => setPlayingVideos((current) => ({ ...current, [index]: true }))}
                                onPause={() => setPlayingVideos((current) => ({ ...current, [index]: false }))}
                                onError={() => setPlaybackErrors((current) => ({ ...current, [index]: true }))}
                            />
                            <div className="reel-shade" aria-hidden="true" />
                            <div className="reel-topline">
                                <Link className="reel-brand" to="/" aria-label="CafeCoffeeDay home">
                                    <span className="reel-brand-mark" aria-hidden="true">C</span>
                                    CafeCoffeeDay
                                </Link>
                                <span className="reel-counter">{String(index + 1).padStart(2, '0')} / {String(foodItems.length).padStart(2, '0')}</span>
                            </div>

                            {playbackErrors[index] && (
                                <button
                                    className="reel-playback-error"
                                    type="button"
                                    onClick={() => togglePlayback(index)}
                                    aria-label={`Retry playing ${item.name}`}
                                >
                                    Video unavailable — tap to retry
                                </button>
                            )}

                            <div className="reel-overlay">
                                <div className="reel-copy">
                                    <p className="reel-store-name">{storeName}</p>
                                    <p className="reel-description" title={description}>{description}</p>
                                    <a
                                        className="reel-store-button"
                                        href={storeUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={`Visit ${storeName}`}
                                    >
                                        Visit store <span aria-hidden="true">↗</span>
                                    </a>
                                </div>
                            </div>
                            <button
                                className="reel-play-toggle"
                                type="button"
                                onClick={() => togglePlayback(index)}
                                aria-label={`${playingVideos[index] ? 'Pause' : 'Play'} ${item.name} video`}
                            >
                                {playingVideos[index] ? '▶' : '▶'}
                            </button>
                            <div className="reel-actions" aria-label={`${item.name} actions`}>
                                <button
                                    className={`reel-action${isLiked ? ' is-active' : ''}`}
                                    type="button"
                                    onClick={() => setLikedItems((current) => ({ ...current, [foodId]: !current[foodId] }))}
                                    aria-label={isLiked ? 'Unlike this food' : 'Like this food'}
                                    aria-pressed={isLiked}
                                >
                                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.7c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z" /></svg>
                                    <span>{isLiked ? 'Liked' : 'Like'}</span>
                                </button>
                                <button
                                    className={`reel-action${isSaved ? ' is-active' : ''}`}
                                    type="button"
                                    onClick={() => {
                                        const nowSaved = toggleSavedFood(foodId)
                                        setSavedItems((current) => nowSaved
                                            ? [...current, foodId]
                                            : current.filter((savedId) => savedId !== foodId))
                                    }}
                                    aria-label={isSaved ? 'Remove from saved' : 'Save this food'}
                                    aria-pressed={isSaved}
                                >
                                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-4-6 4z" /></svg>
                                    <span>{isSaved ? 'Saved' : 'Save'}</span>
                                </button>
                                <button
                                    className="reel-action"
                                    type="button"
                                    onClick={() => setActiveComments(foodId)}
                                    aria-label={`View comments for ${item.name}`}
                                >
                                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8 8 0 0 1-3.4-.8L4 20l1.5-4A7.5 7.5 0 1 1 20 11.5Z" /></svg>
                                    <span>Comments</span>
                                </button>
                            </div>
                            {activeComments === foodId && (
                                <div className="comments-backdrop" onClick={() => setActiveComments('')}>
                                    <section
                                        className="comments-panel"
                                        role="dialog"
                                        aria-modal="true"
                                        aria-label={`Comments for ${item.name}`}
                                        onClick={(event) => event.stopPropagation()}
                                    >
                                        <button
                                            className="comments-close"
                                            type="button"
                                            onClick={() => setActiveComments('')}
                                            aria-label="Close comments"
                                        >
                                            ×
                                        </button>
                                        <h2>Comments</h2>
                                        <p>Join the conversation about {item.name}.</p>
                                        <div className="comments-empty">Comments are coming soon.</div>
                                    </section>
                                </div>
                            )}
                        </article>
                    )
                })}
            </div>
            <FeedNavigation />
        </main>
    )
}

export default Home
