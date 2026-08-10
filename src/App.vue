<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router";
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow">
    <div class="container">
      <RouterLink class="navbar-brand fw-bold" to="/">
        📒 Phone Book
      </RouterLink>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarMenu">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarMenu">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <RouterLink class="nav-link" to="/">
              Home
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" to="/contact-form">
              Contacts
            </RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" to="/about">
              About
            </RouterLink>
          </li>
        </ul>
      </div>

    </div>
  </nav>

  <main class="container mt-4">
    <RouterView />
  </main>
</template>

<style scoped>
.router-link-active {
  font-weight: bold;
  border-bottom: 2px solid #fff;
}

.nav-link {
  transition: 0.3s;
}

.nav-link:hover {
  color: #ffd54f !important;
}
</style>