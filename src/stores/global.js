//A store is a container for managing the state of an app. 
//It is a reactive object and holds the application's data and has methods used for updating and accessing that data. 
//Stores are defined using the defineStore() function and can be registered globally or locally within a component.
import { defineStore } from 'pinia';
import { reactive } from 'vue';
import api from '../api.js';


//defineStore() creates a store. It has 2 arguments, the unique id of the store and the callback function that defines and returns the states and actions of the store.
//States and methods from a store can be accessed globally.
//export useGlobalStore to other files. When we need access to our global state and methods, we will be able to use the useGlobalStore method to create an instance of our global store.
export const useGlobalStore = defineStore('global', () => {

	const token = localStorage.getItem('token')
	const decodedToken = token ? JSON.parse(atob(token.split('.')[1])) : null;

	let user = reactive({
		token,
		email: decodedToken ? decodedToken.email : null,
		isAdmin: decodedToken ? decodedToken.isAdmin : null,
		isLoading: false
	})
	
	async function getUserDetails(token) {
		if(!token){
			user.token = null;
			user.email = null;
			user.isAdmin = null;
			return;
		}

		user.isLoading = true;
		let { data } = await api.get("users/details");
		user.email = data.email;
		user.isAdmin = data.isAdmin;

		user.token = token;
		user.isLoading = false;
	}

	return {
		user,
		getUserDetails
	}
})