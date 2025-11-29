<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-back-button default-href="/sesi14-plugins"></ion-back-button>
        <ion-title>Camera Plugin</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">📷 Camera API</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Overview -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Camera Plugin Overview</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              The Capacitor Camera API provides access to the device's camera for capturing photos
              and accessing the photo gallery. It supports both iOS and Android platforms.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Interactive Demo -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Interactive Demo</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <div v-if="capturedPhoto" class="photo-preview">
              <img :src="capturedPhoto" alt="Captured photo" />
              <ion-button
                expand="block"
                fill="outline"
                @click="clearPhoto"
                class="ion-margin-top"
              >
                Clear Photo
              </ion-button>
            </div>
            <div v-else>
              <ion-button
                expand="block"
                @click="takePhoto"
                class="ion-margin-bottom"
              >
                📷 Take Photo
              </ion-button>
              <ion-button
                expand="block"
                fill="outline"
                @click="pickFromGallery"
              >
                🖼️ Pick from Gallery
              </ion-button>
            </div>

            <ion-item v-if="cameraInfo" class="ion-margin-top">
              <ion-label>
                <p><strong>Photo Info:</strong></p>
                <p>{{ cameraInfo }}</p>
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
            <p>The Camera plugin is already installed in Capacitor. Import it in your component:</p>
            <pre><code>import &#123; Camera, CameraResultType, CameraSource &#125; from '@capacitor/camera';</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Basic Usage -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Basic Usage</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Taking a Photo:</strong></p>
            <pre><code>{{ basicUsageCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Advanced Options -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Camera Options</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Available Options:</strong></p>
            <ul>
              <li><strong>quality:</strong> Image quality (0-100)</li>
              <li><strong>width:</strong> Desired image width</li>
              <li><strong>height:</strong> Desired image height</li>
              <li><strong>correctOrientation:</strong> Auto-rotate based on device orientation</li>
              <li><strong>source:</strong> CAMERA or PHOTOS (gallery)</li>
              <li><strong>resultType:</strong> BASE64, URI, or DATA_URL</li>
              <li><strong>saveToGallery:</strong> Save captured photo to device gallery</li>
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
              <li><strong>User cancelled:</strong> User dismissed the camera</li>
              <li><strong>Permission denied:</strong> User denied camera access</li>
              <li><strong>Camera unavailable:</strong> Device has no camera</li>
              <li><strong>File not found:</strong> Gallery file access failed</li>
            </ul>
            <p class="ion-margin-top"><strong>Best Practice:</strong> Always wrap camera calls in try-catch blocks</p>
          </ion-card-content>
        </ion-card>

        <!-- Best Practices -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Best Practices</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ol>
              <li>Check platform availability before using camera</li>
              <li>Handle permissions gracefully</li>
              <li>Compress images before uploading to server</li>
              <li>Provide user feedback during operations</li>
              <li>Test on real devices (simulator may have limitations)</li>
              <li>Use BASE64 for small images, URI for larger ones</li>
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
let Camera: any = null;
let CameraResultType: any = null;
let CameraSource: any = null;

onMounted(async () => {
  try {
    const mod = await import('@capacitor/camera');
    Camera = mod.Camera;
    CameraResultType = mod.CameraResultType;
    CameraSource = mod.CameraSource;
  } catch (e) {
    // Capacitor not available in dev environment
    console.log('Capacitor Camera module not available');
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

const capturedPhoto = ref<string>('');
const cameraInfo = ref<string>('');
const errorMessage = ref<string>('');

const basicUsageCode = `const photo = await Camera.getPhoto({
  quality: 90,
  allowEditing: true,
  resultType: CameraResultType.Uri,
  source: CameraSource.Camera
});

console.log('Photo URI:', photo.webPath);`;

const iosPermissions = `<key>NSCameraUsageDescription</key>
<string>App needs camera access</string>
<key>NSPhotoLibraryUsageDescription</key>
<string>App needs photo library access</string>`;

const androidPermissions = `<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />`;

const takePhoto = async () => {
  try {
    errorMessage.value = '';
    
    if (Camera) {
      // Use Capacitor Camera
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Uri,
        source: CameraSource.Camera,
        correctOrientation: true,
      });

      if (image.webPath) {
        capturedPhoto.value = image.webPath;
        cameraInfo.value = `Format: ${image.format} | Size: ${image.exif?.PixelXDimension || 'N/A'} x ${image.exif?.PixelYDimension || 'N/A'}`;
      }
    } else {
      // Fallback to browser camera API
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        const video = document.createElement('video');
        video.srcObject = stream;
        video.play();

        // Create canvas and capture frame
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(video, 0, 0);
          capturedPhoto.value = canvas.toDataURL('image/jpeg');
          cameraInfo.value = `Format: JPEG | Size: ${canvas.width} x ${canvas.height}`;
        }

        // Stop stream
        stream.getTracks().forEach(track => track.stop());
      } catch (err: any) {
        errorMessage.value = `Camera Error: ${err.message}`;
      }
    }
  } catch (error: any) {
    if (error.message !== 'User cancelled photos app') {
      errorMessage.value = `Error: ${error.message}`;
    }
  }
};

const pickFromGallery = async () => {
  try {
    errorMessage.value = '';
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Uri,
      source: CameraSource.Photos,
    });

    if (image.webPath) {
      capturedPhoto.value = image.webPath;
      cameraInfo.value = `Format: ${image.format} | Source: Gallery`;
    }
  } catch (error: any) {
    if (error.message !== 'User cancelled photos app') {
      errorMessage.value = `Error: ${error.message}`;
    }
  }
};

const clearPhoto = () => {
  capturedPhoto.value = '';
  cameraInfo.value = '';
  errorMessage.value = '';
};
</script>

<style scoped>
.photo-preview {
  text-align: center;
}

.photo-preview img {
  max-width: 100%;
  max-height: 400px;
  border-radius: 8px;
  margin-bottom: 1rem;
}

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
