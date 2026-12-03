<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="show" class="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-zinc-950/70 backdrop-blur-xs transition-opacity" @click="emit('close')"></div>

        <!-- Modal Dialog Card -->
        <div
          class="relative w-full max-w-5xl h-full max-h-[85vh] flex flex-col bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-200/80 dark:border-white/10 overflow-hidden transform transition-all">

          <!-- Header -->
          <div
            class="px-6 py-4 border-b border-zinc-200/60 dark:border-white/5 bg-zinc-50/50 dark:bg-white/[0.02] flex items-center justify-between shrink-0">
            <div class="flex items-center gap-3">
              <div
                class="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-200/60 dark:border-indigo-500/20 flex items-center justify-center shrink-0">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round"
                    d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
              </div>
              <div>
                <h3 class="text-base font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                  Enroll Trainee
                </h3>
                <p class="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Search eligible trainees and register them to this training program.
                </p>
              </div>
            </div>
            <button @click="emit('close')"
              class="p-1.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors cursor-pointer">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <!-- Toolbar Search & Filters -->
          <div
            class="px-6 py-3.5 bg-white dark:bg-zinc-900 border-b border-zinc-100 dark:border-white/5 flex flex-col sm:flex-row gap-4 shrink-0">
            <div class="relative flex-1 max-w-md">
              <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" fill="none"
                viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input v-model="userSearchQuery" type="text"
                placeholder="Search by name, email, department, designation, or mobile..."
                class="w-full pl-9 pr-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 shadow-xs rounded-xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 outline-none text-zinc-900 dark:text-zinc-100 transition-all"
                autofocus />
            </div>

            <div class="sm:w-60 ml-auto">
              <select v-model="sortBy"
                class="w-full py-2 px-3.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 shadow-xs rounded-xl text-xs text-zinc-700 dark:text-zinc-300 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 cursor-pointer">
                <option value="full_name_asc">Sort: Name (A-Z)</option>
                <option value="full_name_desc">Sort: Name (Z-A)</option>
                <option value="department_asc">Sort: Department</option>
                <option value="designation_asc">Sort: Designation</option>
              </select>
            </div>
          </div>

          <!-- Trainees Data Table -->
          <div class="flex-1 overflow-y-auto custom-scrollbar bg-zinc-50/30 dark:bg-zinc-900">
            <div v-if="isLoading" class="py-20 flex flex-col items-center justify-center gap-2">
              <div class="w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
              <span class="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Querying Trainees
                Database...</span>
            </div>

            <table v-else-if="eligibleUsers && eligibleUsers.length > 0"
              class="w-full text-left border-collapse whitespace-nowrap">
              <thead class="sticky top-0 z-10 bg-white dark:bg-zinc-900 border-b border-zinc-100 dark:border-white/5">
                <tr>
                  <th class="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Trainee</th>
                  <th class="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Designation</th>
                  <th class="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Department</th>
                  <th class="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Group</th>
                  <th
                    class="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 text-center">
                    History</th>
                  <th
                    class="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 text-right">
                    Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-zinc-100 dark:divide-white/5 text-xs">
                <tr v-for="user in eligibleUsers" :key="user._id"
                  class="hover:bg-zinc-50/80 dark:hover:bg-white/[0.02] transition-colors">
                  <td class="px-5 py-3.5">
                    <div class="flex items-center gap-3">
                      <div
                        class="h-8 w-8 shrink-0 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 flex items-center justify-center font-bold text-xs uppercase border border-indigo-200/60 dark:border-indigo-500/20">
                        {{ user.full_name?.charAt(0) }}
                      </div>
                      <div>
                        <p class="text-xs font-bold text-zinc-900 dark:text-zinc-100 leading-none">{{ user.full_name }}
                        </p>
                        <p class="text-[11px] text-zinc-500 mt-1">{{ user.mobile || user.email }}</p>
                      </div>
                    </div>
                  </td>
                  <td class="px-5 py-3.5">
                    <span v-if="user.designation"
                      class="inline-flex items-center px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-700 text-[10px] font-semibold">
                      {{ user.designation }}
                    </span>
                    <span v-else class="text-xs text-zinc-400 italic">—</span>
                  </td>
                  <td class="px-5 py-3.5">
                    <div v-if="user.department" class="flex items-center gap-1.5">
                      <svg class="w-3.5 h-3.5 text-zinc-400 shrink-0" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      <span class="text-xs text-zinc-600 dark:text-zinc-400 max-w-[200px] truncate"
                        :title="user.department">{{ user.department }}</span>
                    </div>
                    <span v-else class="text-xs text-zinc-400 italic">—</span>
                  </td>
                  <td class="px-5 py-3.5">
                    <span v-if="user.group?.group_name"
                      class="inline-flex items-center px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-500/20 text-[10px] font-semibold">
                      {{ user.group.group_name }}
                    </span>
                    <span v-else class="text-xs text-zinc-400 italic">—</span>
                  </td>
                  <td class="px-5 py-3.5 text-center">
                    <button @click="viewHistory(user)"
                      class="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-zinc-600 hover:text-indigo-700 hover:bg-indigo-50 dark:text-zinc-400 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-400 rounded-lg transition-colors border border-transparent hover:border-indigo-200 dark:hover:border-indigo-500/20 cursor-pointer">
                      <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 11-18 0 0118 0z" />
                      </svg>
                      Logs
                    </button>
                  </td>
                  <td class="px-5 py-3.5 text-right">
                    <div class="flex items-center justify-end gap-2">
                      <button @click="viewUserDetails(user)"
                        class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-700/80 text-zinc-700 dark:text-zinc-200 text-xs font-semibold rounded-xl border border-zinc-200 dark:border-zinc-700 shadow-xs transition-all active:scale-95 cursor-pointer"
                        title="View Trainee Details">
                        <svg class="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" fill="none" viewBox="0 0 24 24"
                          stroke="currentColor" stroke-width="2">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path stroke-linecap="round" stroke-linejoin="round"
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        <span>View</span>
                      </button>

                      <button @click="selectUser(user)" :disabled="enrollingUserId === user._id"
                        class="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 rounded-xl text-xs font-semibold transition-all shadow-md shadow-indigo-600/20 active:scale-95 cursor-pointer">
                        <svg v-if="enrollingUserId === user._id" class="w-3.5 h-3.5 animate-spin" fill="none"
                          viewBox="0 0 24 24">
                          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4">
                          </circle>
                          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z">
                          </path>
                        </svg>
                        <svg v-else class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                        </svg>
                        <span>{{ enrollingUserId === user._id ? 'Enrolling...' : 'Enroll' }}</span>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>

            <div v-else class="py-24 flex flex-col items-center justify-center text-center">
              <div
                class="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-400 mb-3">
                <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h4 class="text-sm font-bold text-zinc-900 dark:text-zinc-100">No eligible trainees found</h4>
              <p class="text-xs text-zinc-500 mt-1 max-w-xs">Adjust your search parameters or check if all eligible
                trainees are already enrolled.</p>
            </div>
          </div>

          <!-- Pagination -->
          <div v-if="eligiblePagination && eligiblePagination.totalPages > 1"
            class="px-5 py-3 border-t border-zinc-100 dark:border-white/5 bg-white dark:bg-zinc-900 flex items-center justify-between shrink-0">
            <span class="text-xs text-zinc-500">
              Page <span class="font-bold text-zinc-700 dark:text-zinc-300">{{ eligiblePagination.currentPage }}</span>
              of
              {{ eligiblePagination.totalPages }}
            </span>
            <div class="flex items-center gap-2">
              <button @click="changePage(eligiblePagination.currentPage - 1)"
                :disabled="eligiblePagination.currentPage <= 1 || isLoading"
                class="inline-flex items-center px-3 py-1.5 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs font-semibold text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-700 disabled:opacity-50 transition-colors cursor-pointer">
                Previous
              </button>
              <button @click="changePage(eligiblePagination.currentPage + 1)"
                :disabled="eligiblePagination.currentPage >= eligiblePagination.totalPages || isLoading"
                class="inline-flex items-center px-3 py-1.5 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs font-semibold text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-700 disabled:opacity-50 transition-colors cursor-pointer">
                Next
              </button>
            </div>
          </div>

        </div>
      </div>
    </Transition>
  </Teleport>

  <!-- Trainee Enrollment Logs Modal -->
  <EnrollmentHistoryModal :show="showHistoryModal" :history="userHistory" :loading="isLoading"
    @close="showHistoryModal = false" />

  <!-- Trainee Profile & Details Modal -->
  <TraineeDetailsModal :show="showDetailsModal" :trainee="selectedTrainee" :loading="isDetailsLoading"
    :showEnrollButton="true" @close="showDetailsModal = false"
    @enroll="(t) => { showDetailsModal = false; selectUser(t); }" />
</template>

<script setup>
import { storeToRefs } from 'pinia';
import { ref, watch } from 'vue';
import EnrollmentHistoryModal from '../../../../components/trainingTabs/enrollmentModal/EnrollmentHistoryModal.vue';
import TraineeDetailsModal from '../../../../components/trainingTabs/enrollmentModal/TraineeDetailsModal.vue';
import { useAlertStore } from '../../../../store/alertStore';
import { useEnrollmentStore } from '../../../../store/enrollmentStore';
import { useUserManageStore } from '../../../../store/userManageStore';

const props = defineProps({
  show: { type: Boolean, required: true },
  programId: { type: String, required: true }
});

const emit = defineEmits(['close', 'enrolled']);

const store = useEnrollmentStore();
const userManageStore = useUserManageStore();
const alert = useAlertStore();

const { eligibleUsers, eligiblePagination, userHistory, isLoading } = storeToRefs(store);
const userSearchQuery = ref('');
const sortBy = ref('full_name_asc');
const currentPage = ref(1);
const showHistoryModal = ref(false);
const showDetailsModal = ref(false);
const selectedTrainee = ref(null);
const isDetailsLoading = ref(false);
const enrollingUserId = ref(null);
let debounceTimer = null;

const fetchEligibleUsers = async (page = 1) => {
  if (!props.programId) return;
  currentPage.value = page;
  const parts = sortBy.value.split('_');
  const sortOrder = parts[parts.length - 1]; // 'asc' or 'desc'
  const sortField = parts.slice(0, parts.length - 1).join('_'); // e.g. 'full_name'

  await store.getEligibleUsersByProgram(props.programId, {
    page: currentPage.value,
    limit: 20,
    search: userSearchQuery.value,
    sortBy: sortField,
    sortOrder: sortOrder
  });
};

const changePage = (newPage) => {
  fetchEligibleUsers(newPage);
};

const selectUser = async (user) => {
  if (!user?._id) return;
  enrollingUserId.value = user._id;
  try {
    const res = await store.enrollInTraining(props.programId, user._id);
    if (res.success) {
      alert.success(res.message);
      emit('enrolled');
      fetchEligibleUsers(currentPage.value);
    } else {
      alert.error(res.message);
    }
  } finally {
    enrollingUserId.value = null;
  }
};

const viewHistory = async (user) => {
  const response = await store.fetchTraineeEnrollmentHistory(user._id);
  if (response.success) {
    showHistoryModal.value = true;
  } else {
    alert.error(response.message);
  }
};

const viewUserDetails = async (user) => {
  selectedTrainee.value = user;
  showDetailsModal.value = true;
  isDetailsLoading.value = true;
  try {
    const fullData = await userManageStore.fetchTraineeById(user._id);
    if (fullData) {
      selectedTrainee.value = fullData;
    }
  } catch (error) {
    console.error("Failed to fetch full trainee details:", error);
  } finally {
    isDetailsLoading.value = false;
  }
};

watch(() => props.show, (newVal) => {
  if (newVal) {
    userSearchQuery.value = '';
    sortBy.value = 'full_name_asc';
    fetchEligibleUsers(1);
  }
});

watch(userSearchQuery, () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    fetchEligibleUsers(1);
  }, 400);
});

watch(sortBy, () => {
  fetchEligibleUsers(1);
});
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 5px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: rgba(156, 163, 175, 0.4);
  border-radius: 10px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
