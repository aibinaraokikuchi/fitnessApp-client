<script>
  import NavbarComponent from './components/NavbarComponent.vue';
  import { useGlobalStore } from './stores/global.js';
  import { onBeforeMount } from 'vue';


  export default {
    components: {
      NavbarComponent

    },
    setup() {
      const { getUserDetails } = useGlobalStore()

      // Before the component is mounted, retrieve the user's email from localStorage 
      // and use it to update the global user details.
      onBeforeMount(() => getUserDetails(localStorage.getItem("token")))
    }

  }
</script>

<template>
  <NavbarComponent />

  <div id="loadingOverlay" class="loading-overlay">
      <div class="spinner-wrapper">
          <div class="spinner-border text-primary" role="status">
              <span class="visually-hidden">Loading...</span>
          </div>
      </div>
  </div>

  <!-- 
   <router-view> is a Vue Router component that is used to display the component associated with the current route.
   -->
  <router-view />
</template>

<style scoped>
.loading-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: rgba(0, 0, 0, 0.7); /* Semi-transparent black */
    z-index: 9999; /* Ensure it's on top of other content */
    display: flex;
    justify-content: center;
    align-items: center;
    transition: opacity 0.3s ease-in-out; /* For fade-out effect */
}

.spinner-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100%;
}

#loadingOverlay {
    opacity: 0;
    pointer-events: none; /* Disable interactions when hidden */
}
</style>