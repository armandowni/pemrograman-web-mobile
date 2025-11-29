<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-back-button default-href="/sesi14-plugins"></ion-back-button>
        <ion-title>Geolocation Plugin</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">📍 Geolocation API</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Overview -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Geolocation Plugin Overview</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              The Capacitor Geolocation API provides access to the device's GPS and location services.
              It allows you to get the current position, watch for position changes, and calculate distances.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Interactive Demo -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Interactive Demo</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-button
              expand="block"
              @click="getCurrentLocation"
              :disabled="isLoading"
              class="ion-margin-bottom"
            >
              {{ isLoading ? '⏳ Getting Location...' : '📍 Get Current Location' }}
            </ion-button>
            <ion-button
              expand="block"
              fill="outline"
              @click="startWatching"
              :disabled="isWatching"
              class="ion-margin-bottom"
            >
              {{ isWatching ? '⏸️ Stop Watching' : '👁️ Watch Location' }}
            </ion-button>

            <ion-item v-if="currentLocation" class="ion-margin-top">
              <ion-label>
                <p><strong>Current Location:</strong></p>
                <p>Latitude: {{ currentLocation.latitude.toFixed(6) }}</p>
                <p>Longitude: {{ currentLocation.longitude.toFixed(6) }}</p>
                <p>Accuracy: {{ currentLocation.accuracy?.toFixed(2) }}m</p>
                <p>Altitude: {{ currentLocation.altitude?.toFixed(2) }}m</p>
              </ion-label>
            </ion-item>

            <ion-item v-if="watchedLocations.length > 0" class="ion-margin-top">
              <ion-label>
                <p><strong>Watched Locations ({{ watchedLocations.length }}):</strong></p>
                <p v-for="(loc, idx) in watchedLocations.slice(-3)" :key="idx" class="ion-margin-top">
                  {{ idx + 1 }}. Lat: {{ loc.latitude.toFixed(4) }}, Lng: {{ loc.longitude.toFixed(4) }}
                </p>
              </ion-label>
            </ion-item>

            <ion-item v-if="errorMessage" class="ion-margin-top">
              <ion-label color="danger">
                <p><strong>Error:</strong></p>
                <p>{{ errorMessage }}</p>
              </ion-label>
            </ion-item>
          </ion-card-content>
        </ion-card>

        <!-- Installation -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Installation</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>The Geolocation plugin is already installed in Capacitor. Import it in your component:</p>
            <pre><code>import &#123; Geolocation &#125; from '@capacitor/geolocation';</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Basic Usage -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Basic Usage</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Getting Current Position:</strong></p>
            <pre><code>{{ basicUsageCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Watch Position -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Watch Position</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Continuous Location Tracking:</strong></p>
            <pre><code>{{ watchPositionCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Geolocation Options -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Geolocation Options</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Available Options:</strong></p>
            <ul>
              <li><strong>enableHighAccuracy:</strong> Use GPS for higher accuracy (uses more battery)</li>
              <li><strong>timeout:</strong> Maximum time to wait for location (milliseconds)</li>
              <li><strong>maximumAge:</strong> Use cached location if newer than this (milliseconds)</li>
            </ul>
          </ion-card-content>
        </ion-card>

        <!-- Permissions -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Permissions</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>iOS (Info.plist):</strong></p>
            <pre><code>{{ iosPermissions }}</code></pre>
            <p class="ion-margin-top"><strong>Android (AndroidManifest.xml):</strong></p>
            <pre><code>{{ androidPermissions }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Error Handling -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Error Handling</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Common Errors:</strong></p>
            <ul>
              <li><strong>Permission denied:</strong> User denied location access</li>
              <li><strong>Timeout:</strong> Location took too long to acquire</li>
              <li><strong>Position unavailable:</strong> GPS/location service not available</li>
              <li><strong>Location services disabled:</strong> User disabled location services</li>
            </ul>
          </ion-card-content>
        </ion-card>

        <!-- Best Practices -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Best Practices</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ol>
              <li>Request permissions before accessing location</li>
              <li>Use enableHighAccuracy only when necessary (battery drain)</li>
              <li>Always clean up watchers to prevent battery drain</li>
              <li>Handle timeout and error scenarios gracefully</li>
              <li>Show user feedback during location acquisition</li>
              <li>Cache location data to reduce API calls</li>
              <li>Test on real devices (simulator may have limitations)</li>
            </ol>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

// Lazy load Capacitor modules to avoid dev server errors
let Geolocation: any = null;

onMounted(async () => {
  try {
    const mod = await import('@capacitor/geolocation');
    Geolocation = mod.Geolocation;
  } catch (e) {
    // Capacitor not available in dev environment
    console.log('Capacitor Geolocation module not available');
  }
});
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonBackButton,
  IonItem,
  IonLabel,
} from '@ionic/vue';

interface Location {
  latitude: number;
  longitude: number;
  accuracy?: number;
  altitude?: number;
}

const currentLocation = ref<Location | null>(null);
const watchedLocations = ref<Location[]>([]);
const isLoading = ref(false);
const isWatching = ref(false);
const errorMessage = ref<string>('');
let watchId: string | null = null;

const basicUsageCode = `const coordinates = await Geolocation.getCurrentPosition();

console.log('Latitude:', coordinates.coords.latitude);
console.log('Longitude:', coordinates.coords.longitude);
console.log('Accuracy:', coordinates.coords.accuracy);`;

const watchPositionCode = `const watchId = await Geolocation.watchPosition(
  {
    enableHighAccuracy: true,
    timeout: 16000,
    maximumAge: 0
  },
  (position, err) => {
    if (err) {
      console.error('Error:', err);
      return;
    }
    console.log('Position:', position.coords);
  }
);

// Stop watching
await Geolocation.clearWatch({ id: watchId });`;

const iosPermissions = `<key>NSLocationWhenInUseUsageDescription</key>
<string>App needs location access</string>
<key>NSLocationAlwaysAndWhenInUseUsageDescription</key>
<string>App needs location access</string>`;

const androidPermissions = `<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />`;

const getCurrentLocation = async () => {
  try {
    isLoading.value = true;
    errorMessage.value = '';
    
    // Try Capacitor first, fall back to browser Geolocation API
    if (Geolocation) {
      const coordinates = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      });

      currentLocation.value = {
        latitude: coordinates.coords.latitude,
        longitude: coordinates.coords.longitude,
        accuracy: coordinates.coords.accuracy || undefined,
        altitude: coordinates.coords.altitude || undefined,
      };
    } else {
      // Fallback to browser Geolocation API
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        });
      });

      currentLocation.value = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy || undefined,
        altitude: position.coords.altitude || undefined,
      };
    }
  } catch (error: any) {
    errorMessage.value = `Error: ${error.message}`;
  } finally {
    isLoading.value = false;
  }
};

const startWatching = async () => {
  try {
    if (isWatching.value) {
      // Stop watching
      if (watchId) {
        if (Geolocation) {
          await Geolocation.clearWatch({ id: watchId });
        } else {
          navigator.geolocation.clearWatch(parseInt(watchId));
        }
        watchId = null;
      }
      isWatching.value = false;
      watchedLocations.value = [];
      return;
    }

    errorMessage.value = '';
    
    if (Geolocation) {
      // Use Capacitor
      watchId = await Geolocation.watchPosition(
        {
          enableHighAccuracy: true,
          timeout: 16000,
          maximumAge: 0,
        },
        (position: any, err: any) => {
          if (err) {
            errorMessage.value = `Watch Error: ${err.message}`;
            return;
          }

          if (position) {
            watchedLocations.value.push({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
              accuracy: position.coords.accuracy || undefined,
              altitude: position.coords.altitude || undefined,
            });
          }
        }
      );
    } else {
      // Use browser Geolocation API
      const id = navigator.geolocation.watchPosition(
        (position) => {
          watchedLocations.value.push({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy || undefined,
            altitude: position.coords.altitude || undefined,
          });
        },
        (error) => {
          errorMessage.value = `Watch Error: ${error.message}`;
        },
        {
          enableHighAccuracy: true,
          timeout: 16000,
          maximumAge: 0,
        }
      );
      watchId = id.toString();
    }

    isWatching.value = true;
  } catch (error: any) {
    errorMessage.value = `Error: ${error.message}`;
  }
};
</script>

<style scoped>
pre {
  background-color: #f5f5f5;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  font-size: 0.85rem;
}

code {
  font-family: 'Courier New', monospace;
}

ul, ol {
  padding-left: 1.5rem;
}

li {
  margin-bottom: 0.5rem;
}
</style>
