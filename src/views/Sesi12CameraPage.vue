<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/sesi12-native"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 12: Camera API</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Camera API Examples</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Overview -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Camera API</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              The Camera API allows you to take photos and videos using the device camera. 
              Note: This requires running on a real device or emulator.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Take Photo -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Take Photo</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Capture a photo from the device camera.</p>
            <ion-button @click="takePhoto" class="ion-margin-top">
              📷 Take Photo
            </ion-button>
            <p class="ion-margin-top" v-if="photoMessage">
              <small>{{ photoMessage }}</small>
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Pick Photo -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. Pick Photo from Gallery</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Select a photo from device gallery.</p>
            <ion-button @click="pickPhoto" class="ion-margin-top">
              🖼️ Pick Photo
            </ion-button>
            <p class="ion-margin-top" v-if="galleryMessage">
              <small>{{ galleryMessage }}</small>
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Camera Options -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. Camera Options</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Available Options:</strong></p>
            <ion-list>
              <ion-item>
                <ion-label>
                  <strong>quality</strong><br/>
                  <small>Image quality (0-100)</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>width / height</strong><br/>
                  <small>Resize image dimensions</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>correctOrientation</strong><br/>
                  <small>Auto-rotate based on device orientation</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>source</strong><br/>
                  <small>CAMERA or PHOTOLIBRARY</small>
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
              import { Camera, CameraResultType } from '@capacitor/camera';<br/>
              <br/>
              const takePhoto = async () => {<br/>
              &nbsp;&nbsp;const image = await Camera.getPhoto({<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;quality: 90,<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;allowEditing: true,<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;resultType: CameraResultType.Uri<br/>
              &nbsp;&nbsp;});<br/>
              &nbsp;&nbsp;console.log('Photo:', image.webPath);<br/>
              };
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Permissions -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>5. Permissions</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>iOS (Info.plist):</strong></p>
            <div class="code-block">
              &lt;key&gt;NSCameraUsageDescription&lt;/key&gt;<br/>
              &lt;string&gt;App needs camera access&lt;/string&gt;
            </div>
            <p class="ion-margin-top"><strong>Android (AndroidManifest.xml):</strong></p>
            <div class="code-block">
              &lt;uses-permission android:name="android.permission.CAMERA" /&gt;
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToGeolocation"
        >
          Next: Geolocation API →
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

const photoMessage = ref('');
const galleryMessage = ref('');

const takePhoto = async () => {
  photoMessage.value = '📷 Camera API would be called here (requires real device)';
};

const pickPhoto = async () => {
  galleryMessage.value = '🖼️ Gallery picker would be called here (requires real device)';
};

const goToGeolocation = () => {
  router.push('/sesi12-geolocation');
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
</style>
