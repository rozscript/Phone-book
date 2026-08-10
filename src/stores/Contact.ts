import { defineStore } from "pinia";
import { reactive } from "vue";

export type Contact = {
  id: number;
  name: string;
  lastName: string;
  phone: string;
};

export const useContactStore = defineStore("contact", () => {

  const contacts = reactive<Contact[]>([]);

  // Create
  function addContact(contact: Contact) {
    contacts.push(contact);
  }

  // Delete
  function deleteContact(id: number) {
    const index = contacts.findIndex(
      contact => contact.id === id
    );

    if (index !== -1) {
      contacts.splice(index, 1);
    }
  }

  // Update
  function updateContact(updatedContact: Contact) {
    const index = contacts.findIndex(
      contact => contact.id === updatedContact.id
    );

    if (index !== -1) {
      contacts[index] = updatedContact;
    }
  }

  return {
    contacts,
    addContact,
    deleteContact,
    updateContact
  };
});