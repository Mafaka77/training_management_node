<template>
  <div class="max-w-5xl mx-auto pb-12">
    <Breadcrumbs :items="breadcrumbs" />

    <div v-if="isFetching"
      class="bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-white/10 rounded-2xl p-6 shadow-sm space-y-6 animate-pulse">
      <div class="h-6 w-48 bg-zinc-200 dark:bg-zinc-800 rounded-lg"></div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="h-11 bg-zinc-200 dark:bg-zinc-800 rounded-xl"></div>
        <div class="h-11 bg-zinc-200 dark:bg-zinc-800 rounded-xl"></div>
      </div>
      <div class="h-24 bg-zinc-100 dark:bg-zinc-800/60 rounded-xl"></div>
      <div class="h-32 bg-zinc-100 dark:bg-zinc-800/60 rounded-xl"></div>
    </div>

    <form v-else @submit.prevent="submitForm">
      <section
        class="bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-white/10 rounded-2xl p-6 shadow-sm">

        <div class="flex items-center gap-2 mb-6 text-amber-500">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h2 class="text-lg font-bold tracking-tight">Edit Document</h2>
        </div>

        <div class="grid grid-cols-1 gap-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BaseInput v-model="form.title" label="Document Title" placeholder="e.g. Training Manual 2024"
              type="text" />
            <BaseInput v-model="form.description" label="Short Description"
              placeholder="Brief overview of the document content" type="text" />
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-bold text-zinc-700 dark:text-zinc-300">
              Access Roles
            </label>
            <div class="flex flex-wrap gap-2">
              <button v-for="role in availableRoles" :key="role" type="button" @click="toggleRole(role)" :class="[
                form.accessRoles.includes(role)
                  ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                  : 'bg-white dark:bg-white/5 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-white/10 hover:border-blue-400'
              ]" class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer">
                {{ role }}
              </button>
            </div>
          </div>

          <div v-if="currentFileUrl" class="space-y-2">
            <label class="block text-sm font-bold text-zinc-700 dark:text-zinc-300">
              Current Attachment
            </label>
            <div
              class="flex items-center justify-between gap-4 p-4 rounded-xl bg-zinc-50 dark:bg-white/[0.02] border border-zinc-200 dark:border-white/10">
              <div class="flex items-center gap-3 min-w-0">
                <div class="p-2.5 rounded-lg bg-blue-100 dark:bg-blue-600/20 text-blue-600 dark:text-blue-400 shrink-0">
                  <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <div class="min-w-0">
                  <p class="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                    {{ currentFileName }}
                  </p>
                  <p class="text-xs text-zinc-500 dark:text-zinc-400">
                    {{ currentFileType || 'Document file' }}
                  </p>
                </div>
              </div>

              <a :href="fullFileUrl" target="_blank" rel="noopener noreferrer"
                class="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                View File
              </a>
            </div>
          </div>

          <div class="space-y-2">
            <label class="block text-sm font-bold text-zinc-700 dark:text-zinc-300">
              Replace File <span class="font-normal text-zinc-400">(Optional)</span>
            </label>
            <div @dragover.prevent="isDragging = true" @dragleave.prevent="isDragging = false" @drop.prevent="handleDrop"
              @click="$refs.fileInput.click()" :class="[
                'relative group cursor-pointer border-2 border-dashed rounded-2xl p-6 transition-all duration-200 text-center',
                isDragging
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-500/10'
                  : 'border-zinc-300 dark:border-white/10 hover:border-blue-400 dark:hover:border-blue-500/50 bg-zinc-50 dark:bg-white/[0.02]'
              ]">
              <input ref="fileInput" type="file" :accept="allowedExtensions.join(',')" class="hidden"
                @change="handleFileSelect" />

              <div class="flex flex-col items-center">
                <div
                  class="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-600/20 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <p class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  Click to upload or drag and drop a replacement file
                </p>
                <p class="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">
                  Supported formats: PDF, DOCX, PPTX, XLSX, JPG, PNG (Max 10MB). Leave empty to keep current file.
                </p>
              </div>
            </div>

            <div v-if="form.file"
              class="flex items-center gap-3 p-3 rounded-xl bg-blue-50/50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20">
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                  {{ form.file.name }}
                </p>
                <p class="text-xs text-zinc-500">{{ (form.file.size / 1024 / 1024).toFixed(2) }} MB</p>
              </div>
              <button type="button" @click="clearSelectedFile"
                class="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 text-zinc-400 hover:text-red-500 transition-colors cursor-pointer">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-end gap-4 mt-8 pt-6 border-t border-zinc-100 dark:border-white/5">
          <button type="button" @click="router.push({ name: 'master.documents' })"
            class="px-6 py-2.5 rounded-xl text-zinc-500 hover:bg-zinc-100 dark:hover:bg-white/5 font-semibold transition-all cursor-pointer">
            Cancel
          </button>

          <button type="submit" :disabled="isLoading"
            class="flex items-center justify-center px-8 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-500/30 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed min-w-[160px] cursor-pointer">
            <svg v-if="isLoading" class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
              </path>
            </svg>
            <span>{{ isLoading ? 'Updating...' : 'Update Document' }}</span>
          </button>
        </div>
      </section>
    </form>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import BaseInput from "../../../components/ui/BaseInput.vue";
import Breadcrumbs from "../../../components/ui/Breadcrumbs.vue";
import { useAlertStore } from "../../../store/alertStore.js";
import { useMasterStore } from "../../../store/masterStore.js";

const route = useRoute();
const router = useRouter();
const store = useMasterStore();
const alert = useAlertStore();

const isFetching = ref(true);
const isLoading = ref(false);
const isDragging = ref(false);
const fileInput = ref(null);

const currentFileUrl = ref('');
const currentFileType = ref('');

const availableRoles = ["Admin", "Trainer", "Trainee", "Course Director", "Director", "Employee"];
const allowedExtensions = ['.pdf', '.doc', '.docx', '.ppt', '.pptx', '.xls', '.xlsx', '.jpg', '.jpeg', '.png'];

const form = reactive({
  title: '',
  description: '',
  accessRoles: [],
  file: null,
});

const breadcrumbs = [
  { label: "Documents", to: "/admin/master/documents" },
  { label: "Edit Document" }
];

const imageBaseUrl = (import.meta.env.VITE_IMAGE_URL || '').replace(/\/$/, '');

const fullFileUrl = computed(() => {
  if (!currentFileUrl.value) return '#';
  if (currentFileUrl.value.startsWith('http')) return currentFileUrl.value;
  return `${imageBaseUrl}${currentFileUrl.value}`;
});

const currentFileName = computed(() => {
  if (!currentFileUrl.value) return '';
  return currentFileUrl.value.split('/').pop();
});

const toggleRole = (role) => {
  const idx = form.accessRoles.indexOf(role);
  if (idx >= 0) {
    if (form.accessRoles.length === 1) {
      alert.warning("At least one access role must remain selected.");
      return;
    }
    form.accessRoles.splice(idx, 1);
  } else {
    form.accessRoles.push(role);
  }
};

const validateAndSetFile = (selectedFile) => {
  if (!selectedFile) return;
  const extension = '.' + selectedFile.name.split('.').pop().toLowerCase();
  if (!allowedExtensions.includes(extension)) {
    alert.warning("Unsupported file type. Allowed: PDF, DOC, DOCX, PPT, PPTX, XLS, XLSX, JPG, PNG.");
    return;
  }
  if (selectedFile.size > 10 * 1024 * 1024) {
    alert.warning("File exceeds maximum allowed size of 10MB.");
    return;
  }
  form.file = selectedFile;
};

const handleFileSelect = (event) => {
  validateAndSetFile(event.target.files?.[0]);
};

const handleDrop = (event) => {
  isDragging.value = false;
  validateAndSetFile(event.dataTransfer.files?.[0]);
};

const clearSelectedFile = () => {
  form.file = null;
  if (fileInput.value) {
    fileInput.value.value = '';
  }
};

const fetchDocumentDetails = async () => {
  isFetching.value = true;
  try {
    const res = await store.fetchDocument(route.params.id);
    if (res.success && res.data) {
      form.title = res.data.title || '';
      form.description = res.data.description || '';
      form.accessRoles = Array.isArray(res.data.accessRoles) && res.data.accessRoles.length > 0
        ? [...res.data.accessRoles]
        : ["Admin", "Trainee", "Trainer", "Course Director"];
      currentFileUrl.value = res.data.fileUrl || '';
      currentFileType.value = res.data.fileType || '';
    } else {
      alert.error(res.message || "Failed to load document");
      router.push({ name: 'master.documents' });
    }
  } catch (err) {
    alert.error("Failed to fetch document details");
    router.push({ name: 'master.documents' });
  } finally {
    isFetching.value = false;
  }
};

const submitForm = async () => {
  if (!form.title.trim()) {
    alert.warning("Please provide a document title.");
    return;
  }

  isLoading.value = true;
  const formData = new FormData();
  formData.append('title', form.title.trim());
  formData.append('description', form.description || '');
  formData.append('accessRoles', JSON.stringify(form.accessRoles));
  if (form.file) {
    formData.append('document', form.file);
  }

  try {
    const response = await store.updateDocument(route.params.id, formData);
    if (response.success) {
      alert.success(response.message || "Document updated successfully!");
      router.push({ name: 'master.documents' });
    } else {
      alert.error(response.message || "Failed to update document.");
    }
  } catch (error) {
    alert.error("Update failed. Please check your connection.");
    console.error(error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  fetchDocumentDetails();
});
</script>
