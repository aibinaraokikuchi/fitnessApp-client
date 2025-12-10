<template>
  <div class="container mt-4">

    <!-- HEADER -->
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2>My Workouts</h2>
      <button
        id="addWorkout"
        class="btn btn-success"
        :disabled="isSaving"
        @click="startAdd"
      >
        <span v-if="isSaving">Loading...</span>
        <span v-else>Add Workout</span>
      </button>
    </div>

    <!-- ✅ PAGE LOADING -->
    <div v-if="isLoading" class="text-center py-5">
      <div class="spinner-border text-primary"></div>
      <p class="mt-3">Loading workouts...</p>
    </div>

    <!-- WORKOUT CARDS -->
    <div class="row" v-else>
      <div class="col-md-4 mb-3" v-for="w in workouts" :key="w._id">
        <div class="card shadow h-100">
          <div class="card-body">
            <h5 class="fw-bold">{{ w.name }}</h5>
            <p>Duration: {{ w.duration }} mins</p>
            <p>
              Status:
              <span class="badge" :class="w.status === 'completed' ? 'bg-success' : 'bg-warning'">
                {{ w.status }}
              </span>
            </p>
            <p>Date: {{ formatDate(w.dateAdded) }}</p>
          </div>

          <!-- EDIT / DELETE BUTTONS -->
          <div class="card-footer d-flex justify-content-between">
            <button
              class="btn btn-sm btn-outline-primary"
              :disabled="isSaving"
              @click="startEdit(w)"
            >
              Edit
            </button>

            <button
              class="btn btn-sm btn-outline-danger"
              :disabled="isDeleting === w._id"
              @click="deleteWorkout(w._id)"
            >
              <span v-if="isDeleting === w._id">Deleting...</span>
              <span v-else>Delete</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- ADD / EDIT MODAL -->
    <div class="modal fade" id="workoutModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content">
          <form @submit.prevent="saveWorkout">
            <div class="modal-header">
              <h5 class="modal-title">
                {{ isEditing ? 'Edit Workout' : 'Add Workout' }}
              </h5>
              <button type="button" class="btn-close" @click="closeModal"></button>
            </div>

            <div class="modal-body">
              <input
                v-model="form.name"
                class="form-control mb-2"
                placeholder="Workout Name"
                required
              />
              <input
                v-model="form.duration"
                type="number"
                class="form-control mb-2"
                placeholder="Duration (mins)"
                min="1"
                required
              />
              
              <select
                v-model="form.status"
                class="form-select"
              >
                <option value="active">active</option>
                <option value="completed">completed</option>
              </select>
            </div>

            <div class="modal-footer">
               <button type="button" class="btn btn-secondary" @click="closeModal">
                Cancel
              </button>

              <button type="submit" class="btn btn-success" :disabled="isSaving">
                <span v-if="isSaving">Saving...</span>
                <span v-else>{{ isEditing ? 'Update' : 'Save' }}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
import api from "../api.js";
import { showModal, hideModal } from "../utils/modal.js";
import { Notyf } from 'notyf'

const notyf = new Notyf();

export default {
  data() {
    return {
      workouts: [],
      form: {
        name: "",
        duration: "",
        status: "active",
      },
      isEditing: false,
      editingId: null,

      isLoading: true,
      isSaving: false,
      isDeleting: null,
    };
  },

  methods: {
    async fetchWorkouts() {
        this.isLoading = true;

      try {
        const res = await api.get("/workouts/getMyWorkouts");
        this.workouts = res.data.workouts || res.data;
      } catch (err) {
        console.error(err);
        notyf.error("Failed to load workouts.");
      } finally {
        this.isLoading = false;
      }
    },

    startAdd() {
      this.isEditing = false;
      this.editingId = null;
      this.form = { name: "", duration: "", status: "active" };
      showModal('workoutModal')
    },

    startEdit(workout) {
      this.isEditing = true;
      this.editingId = workout._id;
      this.form = {
        name: workout.name,
        duration: workout.duration,
        status: workout.status || "active",
      };

      showModal('workoutModal')
    },

    async saveWorkout() {
        this.isSaving = true;

      try {
        if (this.isEditing && this.editingId) {
          // UPDATE EXISTING WORKOUT
          await api.patch(`/workouts/updateWorkout/${this.editingId}`, {
            name: this.form.name,
            duration: this.form.duration,
            status: this.form.status,
          });
          notyf.success("Workout updated!");
        } else {
          // ADD NEW WORKOUT
          await api.post("/workouts/addWorkout", {
            name: this.form.name,
            duration: this.form.duration,
            status: this.form.status || "active",
          });
          notyf.success("Workout added!");
        }

        this.closeModal();
        this.fetchWorkouts();
      } catch (err) {
        console.error(err);
        notyf.error("Failed to save workout.");
      } finally {
        this.isSaving = false;
      }
    },

    async deleteWorkout(id) {
      const ok = window.confirm("Delete this workout?");
      if (!ok) return;

      this.isDeleting = id;

      try {
        await api.delete(`/workouts/deleteWorkout/${id}`);
        notyf.success("Workout deleted!");
        this.workouts = this.workouts.filter((w) => w._id !== id);
      } catch (err) {
        console.error(err);
        notyf.error("Failed to delete workout.");
      } finally {
        this.isDeleting = null;
      }
    },

    closeModal() {
      hideModal('workoutModal');

       setTimeout(() => {
        if (document.activeElement) {
          document.activeElement.blur();
        }
      }, 100);

    },

    formatDate(date) {
      return new Date(date).toLocaleDateString();
    },
  },

  mounted() {
    this.fetchWorkouts();
  },
};
</script>
