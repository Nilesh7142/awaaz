// Admin API endpoints
export const adminAPI = {
    // Get platform statistics
    getStats: () => apiRequest('/api/admin/stats'),

    // Get reported comments
    getReportedComments: (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        return apiRequest(`/api/admin/comments/reported${queryString ? `?${queryString}` : ''}`);
    },

    // Flag/unflag comment
    flagComment: (id, isFlagged) =>
        apiRequest(`/api/admin/comments/${id}/flag`, {
            method: 'PUT',
            body: JSON.stringify({ isFlagged }),
        }),

    // Delete comment (admin)
    deleteComment: (id) =>
        apiRequest(`/api/admin/comments/${id}`, {
            method: 'DELETE',
        }),

    // Suspend/unsuspend user
    suspendUser: (id, isSuspended, reason) =>
        apiRequest(`/api/admin/users/${id}/suspend`, {
            method: 'PUT',
            body: JSON.stringify({ isSuspended, reason }),
        }),

    // Make user admin
    makeAdmin: (id) =>
        apiRequest(`/api/admin/users/${id}/make-admin`, {
            method: 'PUT',
        }),

    // Close voting on bill
    closeVoting: (id) =>
        apiRequest(`/api/admin/bills/${id}/close-voting`, {
            method: 'PUT',
        }),
};

// Report comment (user action)
export const reportComment = (id) =>
    apiRequest(`/api/comments/${id}/report`, {
        method: 'POST',
    });
