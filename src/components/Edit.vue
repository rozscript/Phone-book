<template>
  <!-- Modal -->
  <div
    class="modal fade"
    :class="{ show: show }"
    :style="{ display: show ? 'block' : 'none' }"
    tabindex="-1"
    @click.self="closeModal"
  >
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content shadow">

        <!-- Header -->
        <div class="modal-header bg-primary text-white">
          <h5 class="modal-title">
            Edit Contact
          </h5>

          <button
            type="button"
            class="btn-close btn-close-white"
            @click="closeModal"
          ></button>
        </div>

        <!-- Body -->
        <div class="modal-body">

          <form @submit.prevent="updateContact">

            <!-- First Name -->
            <div class="mb-3">
              <label class="form-label">
                First Name
              </label>

              <input
                type="text"
                class="form-control"
                v-model="form.name"
                placeholder="Enter first name"
              />
            </div>

            <!-- Last Name -->
            <div class="mb-3">
              <label class="form-label">
                Last Name
              </label>

              <input
                type="text"
                class="form-control"
                v-model="form.lastName"
                placeholder="Enter last name"
              />
            </div>

            <!-- Phone -->
            <div class="mb-3">
              <label class="form-label">
                Phone Number
              </label>

              <input
                type="text"
                class="form-control"
                v-model="form.phone"
                placeholder="Enter phone number"
              />
            </div>

            <!-- Buttons -->
            <div class="d-flex justify-content-end gap-2">

              <button
                type="button"
                class="btn btn-secondary"
                @click="closeModal"
              >
                Cancel
              </button>

              <button
                type="submit"
                class="btn btn-primary"
              >
                Update Contact
              </button>

            </div>

          </form>

        </div>

      </div>
    </div>
  </div>

  <!-- Backdrop -->
  <div
    v-if="show"
    class="modal-backdrop fade show"
  ></div>
</template>

<script setup lang="ts">
import { reactive, watch } from "vue";
import type { Contact } from "../stores/Contact";
import { useContactStore } from "../stores/Contact";

const props = defineProps<{
  show: boolean;
  contact: Contact | null;
}>();

const emit = defineEmits<{
  close: [];
}>();

const contactStore = useContactStore();

const form = reactive<Contact>({
  id: 0,
  name: "",
  lastName: "",
  phone: "",
});

watch(
  () => props.contact,
  (newContact) => {
    if (newContact) {
      form.id = newContact.id;
      form.name = newContact.name;
      form.lastName = newContact.lastName;
      form.phone = newContact.phone;
    }
  },
  { immediate: true }
);

function updateContact() {
  contactStore.updateContact({
    ...form
  });

  closeModal();
}

function closeModal() {
  emit("close");
}
</script>