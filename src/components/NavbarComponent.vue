<template>
	<nav class="navbar navbar-expand-lg sticky-top bg-light shadow-sm">
  <div class="container">
    <router-link :to="{name: 'Home'}" class="navbar-brand">Enduro</router-link>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
      <div class="navbar-nav ms-auto">
        <router-link class="nav-link" :to="{ name: 'AddCourse'}" v-if="user.isAdmin">Add Workouts</router-link>
        <router-link class="nav-link" :to="{ name: 'Register'}" v-if="!user.token">Register</router-link>
        <router-link class="nav-link" :to="{ name: 'Login'}" v-if="!user.token">Login</router-link>
        <router-link class="nav-link" :to="{ name: 'Logout'}" v-if="user.token">Logout</router-link>
      </div>
    </div>
  </div>
</nav>
</template>

<script setup>
  
  import {onBeforeMount, ref} from 'vue';

  import { useGlobalStore } from '../stores/global.js';

  const { user } = useGlobalStore();

  console.log("NavbarComponent user:", user);

  const email = ref("");

</script>