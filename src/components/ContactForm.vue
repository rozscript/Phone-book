<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-lg-6 col-md-8">
        <div class="card shadow">
          <div class="card-header bg-primary text-white">
            <h3 class="mb-0 text-center">
              Add New Contact
            </h3>
          </div>
          <div class="card-body">
           <form @submit.prevent="contactSubmit">
              <div class="mb-3">
                <label class="form-label">
                  First Name
                </label>
                <input type="text" class="form-control" v-model="contact.name" placeholder="Enter first name" />
              </div>
              <div class="mb-3">
                <label class="form-label">
                  Last Name
                </label>
                <input type="text" class="form-control" v-model="contact.lastName" placeholder="Enter last name" />
              </div>
              <div class="mb-3">
                <label class="form-label">
                  Phone Number
                </label>
                <input type="text" class="form-control" v-model="contact.phone" placeholder="Enter phone number" />
              </div>
              <div class="d-grid">
                <button type="submit" class="btn btn-primary">
                {{ route.params.id ? "Edit Contact" : "Add New Contact" }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { reactive } from "vue";
import { useContactStore, type Contact } from "../stores/Contact";
import { useRoute, useRouter } from "vue-router";
const router = useRouter();
const route = useRoute();
const contact = reactive<Contact>({
  id: 0,
  name: "",
  lastName: "",
  phone: "",
});
const contactStore = useContactStore();
function contactSubmit(){
  contactStore.addContact({
    ...contact,
    id:Date.now(),
  })
  router.push('/')
  contact.name = "";
  contact.lastName = "";
  contact.phone = "";

  const contactId = Number(route.params.id);
  const existingContact = contactStore.contacts.find(
   item => item.id === contactId
);
  console.log('Existing Contact:' , existingContact);

  if (existingContact){
    contact.id = existingContact.id;
    contact.name = existingContact.name;
    contact.lastName = existingContact.lastName;
    contact.phone = existingContact.phone;
  }

  function contactSubmit(){
    if (route.params.id){
      contactStore.updateContact({
        ...contact
      });
    }else{
      contactStore.addContact({
        ...contact,
        id: Date.now(),
      });
    }
  }
  router.push("/")
}
console.log("URL ID:" , route.params.id);
console.log("All Contacts:" , contactStore.contacts);

</script>
