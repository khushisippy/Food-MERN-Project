import { useEffect, useState } from 'react'
import axios from 'axios'
import PartnerLayout from './PartnerLayout'
import './CreateFood.css'

const CreateFood = () => {
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [videoPreview, setVideoPreview] = useState('')
    const [videoName, setVideoName] = useState('')

    useEffect(() => {
        return () => {
            if (videoPreview) URL.revokeObjectURL(videoPreview)
        }
    }, [videoPreview])

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError('')
        setSuccess('')
        setSubmitting(true)

        const form = event.currentTarget
        const formData = new FormData(form)

        try {
            const response = await axios.post('/api/food', formData, {
                withCredentials: true,
            })
            setSuccess(response.data.message || 'Your food item was published.')
            form.reset()
            setVideoPreview('')
            setVideoName('')
        } catch (requestError) {
            setError(requestError.response?.data?.message || 'Unable to publish your food item. Please try again.')
        } finally {
            setSubmitting(false)
        }
    }

    const handleVideoChange = (event) => {
        const file = event.target.files?.[0]
        if (!file) {
            setVideoPreview('')
            setVideoName('')
            return
        }

        setVideoPreview(URL.createObjectURL(file))
        setVideoName(file.name)
    }

    return (
        <PartnerLayout
            active="create"
            title="Share something delicious"
            subtitle="Add a food item and a short video to introduce it to the CafeCoffeeDay community."
        >
            <section className="create-food-layout" aria-label="Create food item">
                <form className="create-food-form" onSubmit={handleSubmit}>
                    <div className="create-food-fields">
                        <label className="create-food-field">
                            <span className="create-food-label">Food name</span>
                            <input
                                type="text"
                                name="name"
                                placeholder="e.g. Garden harvest bowl"
                                autoComplete="off"
                                required
                            />
                        </label>

                        <label className="create-food-field">
                            <span className="create-food-label">
                                Description <span className="create-food-optional">(optional)</span>
                            </span>
                            <textarea
                                name="description"
                                placeholder="Tell people what makes this dish special..."
                                rows="5"
                            />
                        </label>
                    </div>

                    <div className="create-food-video">
                        <span className="create-food-label">Food video</span>
                        <label className="create-food-dropzone" htmlFor="food-video">
                            {videoPreview ? (
                                <video
                                    className="create-food-preview"
                                    src={videoPreview}
                                    muted
                                    loop
                                    controls
                                />
                            ) : (
                                <span className="create-food-upload-icon" aria-hidden="true">
                                    <svg viewBox="0 0 24 24">
                                        <path d="M12 16V4M7.5 8.5 12 4l4.5 4.5M5 14.5v3A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5v-3" />
                                    </svg>
                                </span>
                            )}
                            <strong>{videoName || 'Choose a video'}</strong>
                            <span>{videoName ? 'Click to replace video' : 'MP4, MOV or another video format'}</span>
                        </label>
                        <input
                            id="food-video"
                            className="create-food-file-input"
                            type="file"
                            name="mama"
                            accept="video/*"
                            onChange={handleVideoChange}
                            required
                        />
                    </div>

                    {error && <p className="create-food-message create-food-error" role="alert">{error}</p>}
                    {success && <p className="create-food-message create-food-success" role="status">{success}</p>}

                    <div className="create-food-actions">
                        <button className="create-food-submit" type="submit" disabled={submitting}>
                            {submitting ? 'Publishing...' : 'Publish food'}
                        </button>
                    </div>
                </form>
            </section>
        </PartnerLayout>
    )
}

export default CreateFood
