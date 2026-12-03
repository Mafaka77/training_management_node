import { defineStore } from "pinia";
import api from "../api/axios.js";

export const useEnrollmentStore = defineStore('enrollment', {
    state: () => ({
        enrollments: [],
        enrollment: {},
        isLoading: false,
        isEnrollmentLoading: false,
        pagination: {
            total: 0,
            page: 1,
            limit: 10,
            totalPages: 1
        },
        filters: {
            status: 'All',
            search: '',
        },
        isFoundation: false,
        foundationUsers: [],
        foundationPagination: {
            totalRecords: 0,
            currentPage: 1,
            totalPages: 1,
            limit: 12
        },
        eligibleUsers: [],
        eligiblePagination: {
            totalRecords: 0,
            currentPage: 1,
            totalPages: 1,
            limit: 20
        },
        userHistory: [],
        selectedTraineeList: [],
        trainingDetails: {},
        params: {
            parameter1: '',
            parameter2: '',
            parameter3: '',
        },
        enrolledOrders: [],
    }),
    actions: {

        async fetchEnrollments(params) {
            try {
                const response = await api.get('/enrollments', { params });
                if (response.data.status === 200) {
                    this.enrollments = response.data.enrollments;
                    this.pagination = response.data.pagination;
                }
            } catch (error) {
                console.error("Fetch Error", error);
            }
        },
        async fetchEnrollmentsByProgram(id, params) {
            this.isEnrollmentLoading = true;
            try {
                const response = await api.get(`/enrollments/${id}`, { params });

                if (response.data.status === 200) {
                    this.enrollments = response.data.enrollments;
                    this.pagination = response.data.pagination;
                    this.isFoundation = response.data.isFoundation;
                }
            } catch (error) {
                console.error("Fetch Error", error);
            } finally {
                this.isEnrollmentLoading = false;
            }
        },
        async fetchEnrollmentById(id) {
            this.isLoading = true
            try {
                const response = await api.get(`/enrollment/${id}`);

                this.enrollment = response.data.enrollment;
                this.userHistory = response.data.userHistory;
                this.isLoading = false;
            } catch (ex) {
                this.isLoading = false;
            }
        },
        async updateEnrollmentStatus(id, data) {

            try {
                const response = await api.patch(`/enrollment/${id}`, {
                    status: data
                });
                const statusCode = response.status === 200 && response.data.status === 200;
                if (statusCode) {
                    return { success: true, message: response.data.message }
                }
                return { success: false, message: response.data.message }

            } catch (ex) {
                return { success: false, message: ex }
            }
        },
        async searchFoundationUsers(query) {
            this.isLoading = true;
            try {
                const response = await api.get(`/enrollment/foundation-users?search=${query}`);
                if (response.data.status === 200) {
                    this.foundationUsers = response.data.users;
                }
            } catch (ex) { }
            finally {
                this.isLoading = false;
            }
        },
        async enrollInTraining(trainingId, userId) {
            this.isLoading = true;
            try {
                const response = await api.post(`/enrollment/${trainingId}`, {
                    userId: userId
                });
                if (response.status === 200 && response.data.status === 201) {
                    return { success: true, message: response.data.message }
                }
                return { success: false, message: response.data.message }
            } catch (ex) {
                return { success: false, message: ex.message }
            }
            finally {
                this.isLoading = false;
            }
        },
        async getFoundationUsersByGroup(trainingId, params = {}) {
            this.isLoading = true;
            try {
                // Construct the query parameters
                const queryParams = {
                    page: params.page || 1,
                    limit: params.limit || 12, // 12 fits nicely in a 1, 2, or 3 column grid
                    search: params.search || '',
                    sortBy: params.sortBy || 'mandatoryCourseDueDate',
                    sortOrder: params.sortOrder || 'asc'
                };

                const response = await api.get(`/enrollment/foundation-users/group/${trainingId}`, {
                    params: queryParams
                });

                if (response.status === 200 && response.data.status === 200) {
                    this.foundationUsers = response.data.data;
                    this.foundationPagination = response.data.pagination;
                    console.log(this.foundationUsers);
                }
            } catch (ex) {
                console.error("Failed to fetch foundation users:", ex);
            } finally {
                this.isLoading = false;
            }
        },
        async getEligibleUsersByProgram(trainingId, params = {}) {
            this.isLoading = true;
            try {
                const queryParams = {
                    page: params.page || 1,
                    limit: params.limit || 20,
                    search: params.search || '',
                    sortBy: params.sortBy || 'full_name',
                    sortOrder: params.sortOrder || 'asc',
                    group: params.group || ''
                };

                const response = await api.get(`/enrollment/eligible-users/${trainingId}`, {
                    params: queryParams
                });

                if (response.status === 200 && response.data.status === 200) {
                    this.eligibleUsers = response.data.data;
                    this.eligiblePagination = response.data.pagination;
                    return { success: true, data: response.data.data, pagination: response.data.pagination };
                }
                return { success: false, message: response.data?.message || 'Failed to fetch trainees' };
            } catch (ex) {
                console.error("Failed to fetch eligible users:", ex);
                return { success: false, message: ex.message };
            } finally {
                this.isLoading = false;
            }
        },
        async fetchTraineeEnrollmentHistory(userId) {
            this.isLoading = true;
            try {
                const response = await api.get(`/enrollment/history/${userId}`);
                if (response.status === 200 && response.data.status === 200) {
                    this.userHistory = response.data.data;
                    return { success: true, message: 'History Found' }
                }
                if (response.status === 200 && response.data.status === 204) {
                    return { success: false, message: 'No history found' }
                }
                return { success: false, message: 'Error Occured' }
            } catch (ex) {
                return { success: false, message: ex.message }
            }
            finally {
                this.isLoading = false;
            }
        },
        async fetchEnrollmentDetails(enrollmentId) {
            try {
                var response = await api.get(`/enrollment/${enrollmentId}/details`);
                if (response.status === 200 && response.data.status === 200) {
                    this.enrollment = response.data.enrollment;
                    this.userHistory = response.data.userHistory;
                    return { success: true, message: 'Enrollment Details Found' }
                }
                return { success: false, message: 'Enrollment Details Not Found' }
            } catch (ex) {
                return { success: false, message: ex.message }
            }
        },
        async generateSelectedTraineeOrder(trainingId) {
            this.isLoading = true;
            try {
                const response = await api.get(`/training/${trainingId}/enrollment/order`);
                console.log(response.data);
                if (response.status === 200 && response.data.status === 200) {
                    this.trainingDetails = response.data.training;
                    this.selectedTraineeList = response.data.enrollments
                    return { success: true, message: response.data.message }
                }
                return { success: false, message: response.data.message }
            } catch (ex) {
                console.log(ex)
                return { success: false, message: ex.message }
            }
            finally {
                this.isLoading = false;
            }
        },
        async saveSelectedOrder(data) {
            this.isLoading = true;
            try {
                const response = await api.post(`/training/enrollment/order/store`, {
                    trainingId: data.trainingId,
                    filename: data.filename,
                    htmlContent: data.htmlContent
                });
                if (response.status === 200 && response.data.status === 200) {
                    return { success: true, message: response.data.message, data: response.data.data }
                }
                return { success: false, message: response.data.message }
            } catch (ex) {
                return { success: false, message: ex.message }
            }
            finally {
                this.isLoading = false;
            }
        },
        async handleSignature(trainingId, id) {
            this.isLoading = true;
            try {
                const response = await api.get(`/training/${trainingId}/enrollment/order/${id}/esign`);
                if (response.status === 200 && response.data.status === 200) {
                    this.params.parameter1 = response.data.parameter1;
                    this.params.parameter2 = response.data.parameter2;
                    this.params.parameter3 = response.data.parameter3;
                    return { success: true, message: response.data.message }
                }
                return { success: false, message: response.data.message }
            } catch (ex) {
                console.log(ex);
                return { success: false, message: ex.message }
            }
            finally {
                this.isLoading = false;
            }
        },
        async fetchEnrolledOrdersByTraining(trainingId) {
            this.isLoading = true;
            try {
                const response = await api.get(`/training/${trainingId}/enrollment/orders`);

                if (response.status === 200 && response.data.status === 200) {
                    this.enrolledOrders = response.data.data;
                }
                console.log(this.enrolledOrders);
            } catch (ex) {
                console.error("Fetch Error", ex);
            } finally {
                this.isLoading = false;
            }
        },
        async fetchApprovedForExport(programId) {
            try {
                const response = await api.get(`/enrollments/${programId}`, {
                    params: { status: 'Approved', limit: 9999, page: 1 }
                });
                if (response.data.status === 200) {
                    return { success: true, enrollments: response.data.enrollments };
                }
                return { success: false, enrollments: [] };
            } catch (error) {
                console.error('Export fetch error', error);
                return { success: false, enrollments: [] };
            }
        },
        async deleteEnrolledOrder(id) {
            this.isLoading = true;
            try {
                const response = await api.delete(`/training/enrollment/order/${id}/delete`);
                if (response.status === 200 && response.data.status === 200) {
                    return { success: true, message: response.data.message }
                }
                return { success: false, message: response.data.message }
            } catch (ex) {
                return { success: false, message: ex.message }
            }
            finally {
                this.isLoading = false;
            }
        },
        async deleteEnrollment(id) {
            this.isLoading = true;
            try {
                const response = await api.delete(`/enrollment/${id}`);
                if (response.status === 200 && response.data.status === 200) {
                    return { success: true, message: response.data.message || 'Enrollment deleted successfully' };
                }
                return { success: false, message: response.data?.message || 'Failed to delete enrollment' };
            } catch (ex) {
                return { success: false, message: ex.response?.data?.message || ex.message };
            } finally {
                this.isLoading = false;
            }
        },
    }
});