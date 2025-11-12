// Reviews Module
const ReviewsModule = {
    async showReviews(itemId, type) {
        try {
            const reviews = await API.getReviews(itemId, type);
            this.displayReviewsModal(itemId, type, reviews);
        } catch (error) {
            console.error('Error loading reviews:', error);
            alert('Error loading reviews');
        }
    },

    displayReviewsModal(itemId, type, reviews) {
        // Create or get reviews modal
        let modal = document.getElementById('reviewsDisplayModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'reviewsDisplayModal';
            modal.className = 'modal';
            document.body.appendChild(modal);
        }

        const reviewsArray = Array.isArray(reviews) ? reviews : [reviews];
        const avgRating = this.calculateAverageRating(reviewsArray);

        modal.innerHTML = `
            <div class="modal-content">
                <span class="close" onclick="this.closest('.modal').style.display='none'">&times;</span>
                <h2>Reviews</h2>
                <div class="rating-stars">
                    <strong>Average Rating: ${avgRating.toFixed(1)}/5</strong>
                </div>
                <div class="reviews-list">
                    ${reviewsArray.length > 0 ? reviewsArray.map(review => {
                        const r = this.normalizeReview(review);
                        return `
                            <div class="review-item">
                                <div class="rating-stars">⭐ ${r.rating}/5</div>
                                <p><strong>${r.username}</strong> - ${new Date(r.date).toLocaleDateString()}</p>
                                <p>${r.comment}</p>
                            </div>
                        `;
                    }).join('') : '<p>No reviews yet. Be the first to review!</p>'}
                </div>
                <button class="btn btn-primary" onclick="ReviewsModule.openReviewForm('${itemId}', '${type}')">
                    ${window.i18n ? window.i18n.t('submit.review') : 'Submit Review'}
                </button>
            </div>
        `;
        modal.style.display = 'block';
    },

    openReviewForm(itemId, type) {
        // Close reviews modal
        const reviewsModal = document.getElementById('reviewsDisplayModal');
        if (reviewsModal) {
            reviewsModal.style.display = 'none';
        }

        // Open review form modal
        const modal = document.getElementById('reviewModal');
        if (modal) {
            document.getElementById('reviewItemId').value = itemId;
            document.getElementById('reviewType').value = type;
            modal.style.display = 'block';
        }
    },

    normalizeReview(review) {
        return {
            id: Array.isArray(review.id) ? review.id[0] : review.id,
            itemId: Array.isArray(review.itemId) ? review.itemId[0] : review.itemId,
            type: Array.isArray(review.type) ? review.type[0] : review.type,
            userId: Array.isArray(review.userId) ? review.userId[0] : review.userId,
            username: Array.isArray(review.username) ? review.username[0] : review.username,
            rating: Array.isArray(review.rating) ? review.rating[0] : review.rating,
            comment: Array.isArray(review.comment) ? review.comment[0] : review.comment,
            date: Array.isArray(review.date) ? review.date[0] : review.date
        };
    },

    calculateAverageRating(reviews) {
        if (!reviews || reviews.length === 0) return 0;
        const sum = reviews.reduce((acc, review) => {
            const r = this.normalizeReview(review);
            return acc + parseFloat(r.rating);
        }, 0);
        return sum / reviews.length;
    },

    setupReviewForm() {
        const form = document.getElementById('reviewForm');
        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                await this.handleReviewSubmission();
            });
        }
    },

    async handleReviewSubmission() {
        const userId = window.Auth ? window.Auth.getCurrentUserId() : 'guest';
        if (userId === 'guest') {
            alert('Please login to submit a review');
            window.Auth.showLoginModal();
            return;
        }

        const reviewData = {
            itemId: document.getElementById('reviewItemId').value,
            type: document.getElementById('reviewType').value,
            userId: userId,
            username: window.Auth.currentUser.username || 'Anonymous',
            rating: document.getElementById('reviewRating').value,
            comment: document.getElementById('reviewComment').value
        };

        try {
            const result = await API.createReview(reviewData);
            if (result.success) {
                alert('Review submitted successfully!');
                document.getElementById('reviewModal').style.display = 'none';
                document.getElementById('reviewForm').reset();
                // Refresh reviews
                this.showReviews(reviewData.itemId, reviewData.type);
            }
        } catch (error) {
            console.error('Error submitting review:', error);
            alert('Error submitting review. Please try again.');
        }
    }
};

// Initialize review form on page load
document.addEventListener('DOMContentLoaded', () => {
    ReviewsModule.setupReviewForm();
});

// Export
window.ReviewsModule = ReviewsModule;
window.reviewsModule = ReviewsModule;

