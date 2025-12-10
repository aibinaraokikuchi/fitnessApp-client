import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'notyf/notyf.min.css';
import './assets/main.css'

import { createApp } from 'vue'

import { createPinia } from 'pinia'
import App from './App.vue'

import Home from './pages/HomePage.vue'
import RegisterPage from './pages/RegisterPage.vue'
import LoginPage from './pages/LoginPage.vue'
import LogoutPage from './pages/LogoutPage.vue'
import WorkoutsPage from './pages/WorkoutsPage.vue';

import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      redirect: '/login'
    },
    {
      path: '/register',
      name: 'Register',
      component: RegisterPage
    },
    {
      path: '/login',
      name: 'Login',
      component: LoginPage
    },
    {
      path: '/logout',
      name: 'Logout',
      component: LogoutPage
    },
    {
      path: '/workouts',
      name: 'Workouts',
      component: WorkoutsPage
    }
  ]
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token");

  if (to.path === "/workouts" && !token) {
    next("/login");
  } else {
    next();
  }
});

const app = createApp(App)

app.use(createPinia())

app.use(router)

app.mount('#app')