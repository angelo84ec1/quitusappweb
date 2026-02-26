import { ref, computed } from 'vue'

export interface GoogleReview {
  id: string
  author: string
  rating: number
  text: string
  publishTime: string
  reviewer?: {
    displayName: string
    profilePhotoUrl?: string
  }
}

export const useGoogleReviews = () => {
  const reviews = ref<GoogleReview[]>([])
  const averageRating = ref<number>(0)
  const totalReviewsCount = ref<number>(0)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const config = useRuntimeConfig()

  // Fetch reviews from backend API
  const fetchGoogleReviews = async () => {
    loading.value = true
    error.value = null

    try {
      // Call backend endpoint that fetches from Google Business Profile API
      const response = await fetch(`${config.public.apiBase}/api/google-reviews`)

      if (!response.ok) {
        throw new Error(`Failed to fetch reviews: ${response.statusText}`)
      }

      const data = await response.json()

      // Handle both { data: [...] } and direct array formats
      const reviewsData = Array.isArray(data) ? data : (data.data || data.reviews || [])

      if (Array.isArray(reviewsData)) {
        reviews.value = reviewsData

        // Calculate average rating
        if (reviews.value.length > 0) {
          const sum = reviews.value.reduce((acc, review) => acc + (review.rating || 0), 0)
          averageRating.value = parseFloat((sum / reviews.value.length).toFixed(1))
          totalReviewsCount.value = reviews.value.length
        }

        console.log('Google reviews loaded:', reviews.value.length)
        console.log('Average rating:', averageRating.value)
      } else {
        throw new Error('Invalid reviews data format')
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      error.value = message
      console.error('Error fetching Google reviews:', message)
    } finally {
      loading.value = false
    }
  }

  // Format relative time (e.g., "Hace 2 semanas")
  const formatRelativeTime = (dateString: string, lang: 'es' | 'en' = 'es'): string => {
    try {
      const date = new Date(dateString)
      const now = new Date()
      const diffMs = now.getTime() - date.getTime()
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
      const diffWeeks = Math.floor(diffDays / 7)
      const diffMonths = Math.floor(diffDays / 30)

      if (diffDays === 0) {
        return lang === 'es' ? 'Hoy' : 'Today'
      } else if (diffDays === 1) {
        return lang === 'es' ? 'Hace 1 día' : '1 day ago'
      } else if (diffDays < 7) {
        return lang === 'es' ? `Hace ${diffDays} días` : `${diffDays} days ago`
      } else if (diffWeeks === 1) {
        return lang === 'es' ? 'Hace 1 semana' : '1 week ago'
      } else if (diffWeeks < 4) {
        return lang === 'es' ? `Hace ${diffWeeks} semanas` : `${diffWeeks} weeks ago`
      } else if (diffMonths === 1) {
        return lang === 'es' ? 'Hace 1 mes' : '1 month ago'
      } else if (diffMonths < 12) {
        return lang === 'es' ? `Hace ${diffMonths} meses` : `${diffMonths} months ago`
      } else {
        const years = Math.floor(diffMonths / 12)
        return lang === 'es' ? `Hace ${years} año${years > 1 ? 's' : ''}` : `${years} year${years > 1 ? 's' : ''} ago`
      }
    } catch {
      return dateString
    }
  }

  // Get initials from author name
  const getInitials = (name: string): string => {
    return name
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase())
      .slice(0, 2)
      .join('')
  }

  // Generate a consistent color based on name
  const getAvatarColor = (name: string): string => {
    const colors = [
      'bg-blue-100 dark:bg-blue-900 text-primary',
      'bg-green-100 dark:bg-green-900 text-green-800',
      'bg-purple-100 dark:bg-purple-900 text-purple-800',
      'bg-pink-100 dark:bg-pink-900 text-pink-800',
      'bg-yellow-100 dark:bg-yellow-900 text-yellow-800',
      'bg-indigo-100 dark:bg-indigo-900 text-indigo-800'
    ]
    const hash = name.charCodeAt(0)
    return colors[hash % colors.length]
  }

  // Computed for displayed reviews (show first 3)
  const displayedReviews = computed(() => {
    return reviews.value.slice(0, 3)
  })

  return {
    reviews,
    displayedReviews,
    averageRating,
    totalReviewsCount,
    loading,
    error,
    fetchGoogleReviews,
    formatRelativeTime,
    getInitials,
    getAvatarColor
  }
}
