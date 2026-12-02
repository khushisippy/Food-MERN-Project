const SAVED_FOODS_KEY = 'cafecoffeeday-saved-foods'

export const getSavedFoodIds = () => {
    const savedIds = window.localStorage.getItem(SAVED_FOODS_KEY)
    return savedIds ? savedIds.split(',').filter(Boolean) : []
}

export const toggleSavedFood = (foodId) => {
    const savedIds = getSavedFoodIds()
    const isSaved = savedIds.includes(foodId)
    const nextSavedIds = isSaved
        ? savedIds.filter((savedId) => savedId !== foodId)
        : [...savedIds, foodId]

    window.localStorage.setItem(SAVED_FOODS_KEY, nextSavedIds.join(','))
    return !isSaved
}
