<template>
  <table class="table table-sm">
    <thead>
      <tr>
        <th scope="col">ID</th>
        <th scope="col">Name</th>
        <th scope="col">LastName</th>
        <th scope="col">Phone</th>
        <th scope="col">Action</th>
      </tr>
    </thead>
<tbody>
  <tr
    v-for="contact in contctStore.contacts"
    :key="contact.id"
  >
    <th scope="row">
      {{ contact.id }}
    </th>

    <td>{{ contact.name }}</td>
    <td>{{ contact.lastName }}</td>
    <td>{{ contact.phone }}</td>

    <td>
      <button
        class="btn btn-sm btn-warning me-2"
        type="button"
        @click="editContact(contact)"
      >
        Edit
        <i class="fa fa-edit"></i>
      </button>

      <button
        class="btn btn-sm btn-danger"
        type="button"
        @click="deleteContact(contact.id)"
      >
        Delete
        <i class="fa fa-trash"></i>
      </button>
    </td>
  </tr>
</tbody>
  </table>
  <Edit
  :show="showEditModal"
  :contact="selectedContact"
  @close="closeEditModal"
/>
</template>
<script setup lang="ts">
import { ref } from "vue";
import Edit from "./Edit.vue";
import {
  useContactStore,
  type Contact
} from "@/stores/Contact";

const contctStore = useContactStore();

const showEditModal = ref(false);

const selectedContact = ref<Contact | null>(null);

function editContact(contact: Contact) {
  selectedContact.value = contact;
  showEditModal.value = true;
}

function closeEditModal() {
  showEditModal.value = false;
  selectedContact.value = null;
}

function deleteContact(id: number) {
  contctStore.deleteContact(id);
}
</script>