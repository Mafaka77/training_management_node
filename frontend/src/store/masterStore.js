import { defineStore } from "pinia";
import api from "../api/axios.js";

export const useMasterStore = defineStore('master', {
    state: () => ({
        rooms: [],
        loading: false,
        categories: [],
        isCatLoading: false,
        documents: [],
        isDocLoading: false,
        faqs: [],
        isFAQLoading: false,
        isBannerLoading: false,
        banners: [],
        locations: [],
        isLocationLoading: false,
        departmentParents: [],
        isDeptParentLoading: false,
        deptParentPagination: null,
    }),
    actions: {
        async submitRoom(data) {
            try {
                const response = await api.post('/submit-training-room', data);
                const statusCode = response.status === 200 && response.data.status === 201;
                if (!statusCode) {
                    return { success: false, message: response.data.message }
                }
                return { success: true, message: response.data.message }
            } catch (err) {
                return { success: false, message: err.message }
            }
        },
        async fetchRooms() {
            this.loading = true;
            try {
                const response = await api.get('/get-training-room',);
                this.rooms = response.data.rooms;
                this.loading = false;
            } catch (error) {
                console.error("Error fetching masters:", error);
            } finally {
                this.loading = false;
            }
        },

        async getRoomById(id) {
            try {
                const response = await api.get(`/room/${id}`);
                return response.data.room;
            } catch (err) {
                throw err;
            }
        },

        async updateRoom(id, data) {
            try {
                const response = await api.put(`/room/${id}`, data);
                return { success: true, message: response.data.message };
            } catch (err) {
                return { success: false, message: err.response?.data?.message || "Update failed" };
            }
        },
        async deleteRoom(id) {

            try {
                const response = await api.delete(`/room/${id}`);
                console.log(response)
                return { success: true, message: response.data.message };
            } catch (err) {
                return { success: false, message: err.response?.data?.message || "Deletion failed" };
            }
        },
        async fetchCategories() {
            this.isCatLoading = true;
            try {
                const response = await api.get('/get-training-category');
                this.categories = response.data.categories;
            } catch (error) {
                console.error("Error fetching categories:", error);
            } finally {
                this.isCatLoading = false;
            }
        },
        async submitCategory(data) {
            try {
                const response = await api.post('/submit-training-category', data);
                const statusCode = response.status === 200 && response.data.status === 201;
                if (!statusCode) {
                    return { success: false, message: response.data.message }
                }
                return { success: true, message: response.data.message }
            } catch (err) {
                return { success: false, message: err.message }
            }
        },
        async deleteCategory(id) {
            try {
                const response = await api.delete(`/training-category/${id}`);
                console.log(response)
                return { success: true, message: response.data.message };
            } catch (err) {
                return { success: false, message: err.response?.data?.message || "Deletion failed" };
            }
        },
        async fetchCategory(id) {
            try {
                const response = await api.get(`/training-category/${id}`);
                if (response.status === 200 && response.data.status === 200) {
                    return { success: true, data: response.data.category }
                } else {
                    return { success: false, data: null, message: response.data.message || "Failed to fetch category" }
                }
            } catch (ex) {
                return { success: false, data: null, message: ex.message }
            }
        },
        async updateCategory(id, data) {
            try {
                const response = await api.put(`/training-category/${id}`, data);
                return { success: true, message: response.data.message };
            } catch (err) {
                return { success: false, message: err.response?.data?.message || "Update failed" };
            }
        },
        async fetchDocuments() {
            this.isDocLoading = true;
            try {
                const response = await api.get('/documents');
                this.documents = response.data.documents;
            } catch (error) {
                console.error("Error fetching documents:", error);
            } finally {
                this.isDocLoading = false;
            }
        },
        async fetchDocument(id) {
            try {
                const response = await api.get(`/document/${id}`);
                if (response.data?.status === 200 && response.data?.document) {
                    return { success: true, data: response.data.document };
                }
                return { success: false, message: response.data?.message || "Document not found" };
            } catch (err) {
                return { success: false, message: err.response?.data?.message || "Failed to fetch document" };
            }
        },
        async updateDocument(id, data) {
            try {
                const response = await api.put(`/document/${id}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                const isSuccess = response.status === 200 && response.data?.status === 200;
                if (!isSuccess) {
                    return { success: false, message: response.data?.message || "Update failed" };
                }
                return { success: true, message: response.data?.message || "Document updated successfully", data: response.data?.document };
            } catch (err) {
                return { success: false, message: err.response?.data?.message || err.message || "Update failed" };
            }
        },
        async submitDocument(data) {
            try {
                const response = await api.post('/documents', data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                const isSuccess = response.status === 200 || response.status === 201 || response.data?.status === 200 || response.data?.status === 201;
                if (!isSuccess) {
                    return { success: false, message: response.data?.message || "Upload failed" };
                }
                return { success: true, message: response.data?.message || "Documents uploaded successfully" };
            } catch (err) {
                return { success: false, message: err.response?.data?.message || err.message };
            }
        },
        async deleteDocument(id) {
            try {
                const response = await api.delete(`/document/${id}`);
                return { success: true, message: response.data.message };
            } catch (err) {
                return { success: false, message: err.response?.data?.message || "Deletion failed" };
            }
        },
        async fetchFAQs() {
            this.isFAQLoading = true;
            try {
                const response = await api.get('/faqs');
                this.faqs = response.data.faqs;
            } catch (error) {
                console.error("Error fetching FAQs:", error);
            } finally {
                this.isFAQLoading = false;
            }
        },
        async submitFAQ(data) {
            try {
                const response = await api.post('/faqs', data);
                const statusCode = response.status === 200 && response.data.status === 201;
                if (!statusCode) {
                    return { success: false, message: response.data.message }
                }
                return { success: true, message: response.data.message }
            } catch (err) {
                return { success: false, message: err.message }
            }
        },
        async deleteFAQ(id) {
            try {
                const response = await api.delete(`/faqs/${id}`);
                return { success: true, message: response.data.message };
            } catch (err) {
                return { success: false, message: err.response?.data?.message || "Deletion failed" };
            }
        },
        async fetchBanners() {
            try {
                const response = await api.get('/banners');
                console.log(response.data.banners)
                this.banners = response.data.banners;
            } catch (err) {

            }
        },
        async submitBanner(data) {
            try {
                const response = await api.post('/banner', data);
                const statusCode = response.status === 200 && response.data.status === 201;
                if (statusCode) {
                    return { success: true, message: response.data.message }
                }
                return { success: false, message: "Unexpected response from server" }
            } catch (err) {
                return { success: false, message: err.message }
            }
        },
        async deleteBanner(id) {
            try {
                const response = await api.delete(`/banner/${id}`);
                return { success: true, message: response.data.message };
            } catch (err) {
                return { success: false, message: err.response?.data?.message || "Deletion failed" };
            }
        },
        async fetchLocations() {
            this.isLocationLoading = true;
            try {
                const response = await api.get('/locations');
                this.locations = response.data.locations;
            } catch (error) {
                console.error("Error fetching locations:", error);
            } finally {
                this.isLocationLoading = false;
            }
        },
        async submitLocation(data) {
            try {
                const response = await api.post('/location', data);
                const statusCode = response.status === 200 && response.data.status === 201;
                if (!statusCode) {
                    return { success: false, message: response.data.message }
                }
                return { success: true, message: response.data.message }
            } catch (err) {
                return { success: false, message: err.message }
            }
        },
        async fetchLocation(id) {
            try {
                const response = await api.get(`/location/${id}`);
                if (response.status === 200 && (response.data.status === 200 || response.data.location)) {
                    return { success: true, data: response.data.location };
                } else {
                    return { success: false, data: null, message: response.data.message || "Failed to fetch location" };
                }
            } catch (ex) {
                return { success: false, data: null, message: ex.response?.data?.message || ex.message };
            }
        },
        async updateLocation(id, data) {
            try {
                const response = await api.put(`/location/${id}`, data);
                return { success: true, message: response.data.message };
            } catch (err) {
                return { success: false, message: err.response?.data?.message || err.message || "Update failed" };
            }
        },
        async deleteLocation(id) {
            try {
                const response = await api.delete(`/location/${id}`);
                return { success: true, message: response.data.message };
            } catch (err) {
                return { success: false, message: err.response?.data?.message || "Deletion failed" };
            }
        },
        async fetchDepartmentParents(params = {}) {
            this.isDeptParentLoading = true;
            try {
                const response = await api.get('/department-parents', { params });
                this.departmentParents = response.data.departmentParents || [];
                this.deptParentPagination = response.data.pagination || {
                    total: this.departmentParents.length,
                    page: 1,
                    limit: this.departmentParents.length || 10,
                    totalPages: 1
                };
                return { success: true, data: this.departmentParents, pagination: this.deptParentPagination };
            } catch (error) {
                console.error("Error fetching department parents:", error);
                return { success: false, message: error.response?.data?.message || error.message };
            } finally {
                this.isDeptParentLoading = false;
            }
        },
        async fetchDepartmentParent(id) {
            try {
                const response = await api.get(`/department-parent/${id}`);
                if (response.status === 200 && response.data.status === 200) {
                    return { success: true, data: response.data.departmentParent };
                } else {
                    return { success: false, data: null, message: response.data.message || "Failed to fetch department" };
                }
            } catch (ex) {
                return { success: false, data: null, message: ex.response?.data?.message || ex.message };
            }
        },
        async submitDepartmentParent(data) {
            try {
                const response = await api.post('/department-parent', data);
                const statusCode = response.status === 200 && (response.data.status === 201 || response.data.status === 200);
                if (!statusCode) {
                    return { success: false, message: response.data.message || "Failed to create department" };
                }
                return { success: true, message: response.data.message, data: response.data.departmentParent };
            } catch (err) {
                return { success: false, message: err.response?.data?.message || err.message };
            }
        },
        async updateDepartmentParent(id, data) {
            try {
                const response = await api.put(`/department-parent/${id}`, data);
                const statusCode = response.status === 200 && (response.data.status === 200 || response.data.status === 201);
                if (!statusCode) {
                    return { success: false, message: response.data.message || "Failed to update department" };
                }
                return { success: true, message: response.data.message, data: response.data.departmentParent };
            } catch (err) {
                return { success: false, message: err.response?.data?.message || err.message };
            }
        },
        async deleteDepartmentParent(id) {
            try {
                const response = await api.delete(`/department-parent/${id}`);
                const statusCode = response.status === 200 && response.data.status === 200;
                if (!statusCode) {
                    return { success: false, message: response.data.message || "Deletion failed" };
                }
                return { success: true, message: response.data.message };
            } catch (err) {
                return { success: false, message: err.response?.data?.message || "Deletion failed" };
            }
        },
    },
});