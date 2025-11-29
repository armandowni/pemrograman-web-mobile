<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/sesi12-native"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 12: Geolocation API</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Geolocation API Examples</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Overview -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Geolocation API</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              The Geolocation API provides device location information including 
              latitude, longitude, altitude, and accuracy.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Get Current Position -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Get Current Position</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Get the device's current location.</p>
            <ion-button @click="getCurrentPosition" class="ion-margin-top">
              📍 Get Current Location
            </ion-button>
            <p class="ion-margin-top" v-if="locationMessage">
              <small>{{ locationMessage }}</small>
            </p>
            <div v-if="currentLocation" class="location-box">
              <p><strong>Latitude:</strong> {{ currentLocation.latitude }}</p>
              <p><strong>Longitude:</strong> {{ currentLocation.longitude }}</p>
              <p><strong>Accuracy:</strong> {{ currentLocation.accuracy }}m</p>
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Watch Position -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. Watch Position (Real-time)</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Track device location in real-time.</p>
            <ion-button @click="toggleWatchPosition" class="ion-margin-top">
              {{ isWatching ? '⏹️ Stop Watching' : '▶️ Start Watching' }}
            </ion-button>
            <p class="ion-margin-top" v-if="watchMessage">
              <small>{{ watchMessage }}</small>
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Location Options -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. Geolocation Options</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Available Options:</strong></p>
            <ion-list>
              <ion-item>
                <ion-label>
                  <strong>enableHighAccuracy</strong><br/>
                  <small>Use GPS for higher accuracy</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>timeout</strong><br/>
                  <small>Maximum time to wait (milliseconds)</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>maximumAge</strong><br/>
                  <small>Cache location for specified time</small>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <!-- Implementation Example -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. Implementation Example</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <div class="code-block">
              import { Geolocation } from '@capacitor/geolocation';<br/>
              <br/>
              const getCurrentPosition = async () => {<br/>
              &nbsp;&nbsp;const coordinates = await Geolocation.getCurrentPosition();<br/>
              &nbsp;&nbsp;console.log('Lat:', coordinates.coords.latitude);<br/>
              &nbsp;&nbsp;console.log('Lng:', coordinates.coords.longitude);<br/>
              };
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Use Cases -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>5. Common Use Cases</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>
                  <strong>Location-based Services</strong><br/>
                  <small>Find nearby places, restaurants, etc.</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Delivery Tracking</strong><br/>
                  <small>Track delivery person location</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Fitness Apps</strong><br/>
                  <small>Track running/walking routes</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Social Apps</strong><br/>
                  <small>Share location with friends</small>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToPreferences"
        >
          Next: Preferences API →
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonList,
  IonItem,
  IonLabel,
  IonButtons,
  IonBackButton,
} from '@ionic/vue';

const router = useRouter();

interface Location {
  latitude: number;
  longitude: number;
  accuracy: number;
}

const currentLocation = ref<Location | null>(null);
const locationMessage = ref('');
const watchMessage = ref('');
const isWatching = ref(false);

const getCurrentPosition = async () => {
  locationMessage.value = '📍 Geolocation API would be called here (requires real device)';
  // Mock location data
  currentLocation.value = {
    latitude: 37.7749,
    longitude: -122.4194,
    accuracy: 10,
  };
};

const toggleWatchPosition = async () => {
  isWatching.value = !isWatching.value;
  if (isWatching.value) {
    watchMessage.value = '▶️ Watching position (real device required)';
  } else {
    watchMessage.value = '⏹️ Stopped watching position';
  }
};

const goToPreferences = () => {
  router.push('/sesi12-preferences');
};
</script>

<style scoped>
.code-block {
  background-color: #1e1e1e;
  color: #d4d4d4;
  padding: 12px;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 12px;
  overflow-x: auto;
  margin: 10px 0;
}

.location-box {
  background-color: #e3f2fd;
  padding: 15px;
  border-radius: 4px;
  margin-top: 10px;
  border-left: 4px solid #2196f3;
}

.location-box p {
  margin: 5px 0;
  font-size: 14px;
}
</style>
