<script>
	
	import BannerComponent from '../components/BannerComponent.vue';
	import HighlightsComponent from '../components/HighlightsComponent.vue';

	export default {
		components: {
			BannerComponent,
			HighlightsComponent
		},
		
		data() {
			return {
				bannerProps: {
					title: "Enduro Fitness App",
					tagline: "For healthy body and mind",
					destination: "My Workouts",
					buttonLabel: "View My Workouts"
				}
			}
		}
	}
</script>

<template>
  <div class="container-fluid">
  	 
    <HighlightsComponent />
  </div>
</template>