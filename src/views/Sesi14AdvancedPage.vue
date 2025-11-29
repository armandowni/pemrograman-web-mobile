<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-back-button default-href="/sesi14-plugins"></ion-back-button>
        <ion-title>Advanced Patterns</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">⚙️ Advanced Plugin Patterns</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Overview -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Advanced Plugin Patterns</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Learn advanced patterns for working with Capacitor plugins including error handling,
              retry logic, caching, and platform detection.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Permission Handling -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Permission Handling</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Checking and Requesting Permissions:</strong></p>
            <pre><code>{{ permissionHandlingCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Retry Logic -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Retry Logic</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Implementing Exponential Backoff:</strong></p>
            <pre><code>{{ retryLogicCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Caching Pattern -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Caching Pattern</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Cache Location Data:</strong></p>
            <pre><code>{{ cachingPatternCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Platform Detection -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Platform Detection</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Detecting Platform and Capabilities:</strong></p>
            <pre><code>{{ platformDetectionCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Error Handling Strategy -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Error Handling Strategy</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Comprehensive Error Handling:</strong></p>
            <pre><code>{{ errorHandlingCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Plugin Wrapper Service -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Plugin Wrapper Service</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Creating a Reusable Plugin Service:</strong></p>
            <pre><code>{{ pluginServiceCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Best Practices -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Best Practices</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ol>
              <li><strong>Always handle errors:</strong> Plugins can fail for many reasons</li>
              <li><strong>Request permissions explicitly:</strong> Don't assume permissions are granted</li>
              <li><strong>Implement retry logic:</strong> Network and permission issues are temporary</li>
              <li><strong>Cache results:</strong> Reduce battery drain and improve performance</li>
              <li><strong>Detect platform:</strong> Web and native have different capabilities</li>
              <li><strong>Provide user feedback:</strong> Show loading states and error messages</li>
              <li><strong>Clean up resources:</strong> Stop watchers and clear timers</li>
              <li><strong>Test on real devices:</strong> Simulators don't have all features</li>
            </ol>
          </ion-card-content>
        </ion-card>

        <!-- Common Pitfalls -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Common Pitfalls</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ul>
              <li><strong>Forgetting to clean up watchers:</strong> Causes battery drain</li>
              <li><strong>Not handling permission denials:</strong> App crashes</li>
              <li><strong>Assuming web support:</strong> Some plugins only work on native</li>
              <li><strong>Not caching results:</strong> Excessive API calls</li>
              <li><strong>Ignoring timeout errors:</strong> App hangs waiting for location</li>
              <li><strong>Not testing on real devices:</strong> Simulator limitations hide bugs</li>
            </ul>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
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
  IonBackButton,
} from '@ionic/vue';

const permissionHandlingCode = `import { Geolocation } from '@capacitor/geolocation';

async function requestLocationPermission() {
  try {
    // Check current permission status
    const status = await Geolocation.checkPermissions();
    
    if (status.location === 'granted') {
      return true;
    }
    
    // Request permission if not granted
    const result = await Geolocation.requestPermissions();
    return result.location === 'granted';
  } catch (error) {
    console.error('Permission error:', error);
    return false;
  }
}`;

const retryLogicCode = `async function getLocationWithRetry(
  maxRetries = 3,
  initialDelay = 1000
) {
  let lastError: any;
  
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 10000,
      });
    } catch (error) {
      lastError = error;
      
      // Exponential backoff
      const delay = initialDelay * Math.pow(2, i);
      console.log(\`Retry \${i + 1}/\${maxRetries} after \${delay}ms\`);
      
      await new Promise(resolve => 
        setTimeout(resolve, delay)
      );
    }
  }
  
  throw lastError;
}`;

const cachingPatternCode = `interface CachedLocation {
  coords: any;
  timestamp: number;
}

const locationCache = ref<CachedLocation | null>(null);
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

async function getCachedLocation() {
  const now = Date.now();
  
  // Return cached location if still valid
  if (locationCache.value && 
      now - locationCache.value.timestamp < CACHE_DURATION) {
    return locationCache.value.coords;
  }
  
  // Fetch new location
  const position = await Geolocation.getCurrentPosition();
  
  // Cache the result
  locationCache.value = {
    coords: position.coords,
    timestamp: now,
  };
  
  return position.coords;
}`;

const platformDetectionCode = `import { Capacitor } from '@capacitor/core';

function isNativePlatform() {
  return Capacitor.isNativePlatform();
}

function getPlatform() {
  return Capacitor.getPlatform();
  // Returns: 'ios', 'android', or 'web'
}

async function usePluginWithFallback() {
  if (!isNativePlatform()) {
    // Use web API fallback
    return navigator.geolocation.getCurrentPosition(...);
  }
  
  // Use native plugin
  return Geolocation.getCurrentPosition();
}`;

const errorHandlingCode = `async function getLocationSafely() {
  try {
    const position = await Geolocation.getCurrentPosition({
      enableHighAccuracy: true,
      timeout: 10000,
    });
    return position;
  } catch (error: any) {
    // Handle specific error types
    if (error.code === 'PERMISSION_DENIED') {
      console.error('User denied location access');
      // Show permission request UI
    } else if (error.code === 'POSITION_UNAVAILABLE') {
      console.error('Location not available');
      // Show fallback UI
    } else if (error.code === 'TIMEOUT') {
      console.error('Location request timed out');
      // Retry or use cached location
    } else {
      console.error('Unknown error:', error.message);
    }
    
    // Return null or fallback value
    return null;
  }
}`;

const pluginServiceCode = `// services/pluginService.ts
import { Geolocation } from '@capacitor/geolocation';
import { Camera } from '@capacitor/camera';

class PluginService {
  private locationCache: any = null;
  private cacheTime = 0;
  private readonly CACHE_DURATION = 5 * 60 * 1000;
  
  async getLocation(useCache = true) {
    const now = Date.now();
    
    if (useCache && this.locationCache && 
        now - this.cacheTime < this.CACHE_DURATION) {
      return this.locationCache;
    }
    
    try {
      const position = await Geolocation.getCurrentPosition();
      this.locationCache = position;
      this.cacheTime = now;
      return position;
    } catch (error) {
      throw this.handleError(error);
    }
  }
  
  async takePhoto() {
    try {
      return await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: 'uri',
      });
    } catch (error) {
      throw this.handleError(error);
    }
  }
  
  private handleError(error: any) {
    if (error.message?.includes('cancelled')) {
      return new Error('User cancelled operation');
    }
    return error;
  }
}

export default new PluginService();`;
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

ol, ul {
  padding-left: 1.5rem;
}

li {
  margin-bottom: 0.5rem;
}
</style>
