<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 6: Ionic Setup</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Ionic Installation & Environment</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Prerequisites -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Prerequisites</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Required Software:</strong></p>
            <ion-list>
              <ion-item>
                <ion-label>Node.js & npm (v14+)</ion-label>
              </ion-item>
              <ion-item>
                <ion-label>Git</ion-label>
              </ion-item>
              <ion-item>
                <ion-label>Android Studio (for Android development)</ion-label>
              </ion-item>
              <ion-item>
                <ion-label>Xcode (for iOS development - macOS only)</ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <!-- Ionic CLI Installation -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. Ionic CLI Installation</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Install globally:</strong></p>
            <div class="code-block">
              npm install -g @ionic/cli
            </div>
            <p class="ion-margin-top"><strong>Verify installation:</strong></p>
            <div class="code-block">
              ionic --version
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Project Structure -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. Project Structure</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Key directories:</strong></p>
            <div class="code-block">
              src/
              ├── components/     (Reusable components)
              ├── views/          (Page components)
              ├── router/         (Vue Router config)
              ├── composables/    (Composition API logic)
              ├── services/       (API & utilities)
              ├── App.vue         (Root component)
              └── main.ts         (Entry point)
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Capacitor Setup -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. Capacitor Configuration</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Initialize Capacitor:</strong></p>
            <div class="code-block">
              npx cap init [appName] [appId]
            </div>
            <p class="ion-margin-top"><strong>Add platforms:</strong></p>
            <div class="code-block">
              npx cap add android<br/>
              npx cap add ios
            </div>
            <p class="ion-margin-top"><strong>Build and sync:</strong></p>
            <div class="code-block">
              npm run build<br/>
              npx cap sync
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Environment Variables -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>5. Environment Variables</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Create .env file:</strong></p>
            <div class="code-block">
              VITE_API_URL=https://api.example.com<br/>
              VITE_APP_NAME=MyApp
            </div>
            <p class="ion-margin-top"><strong>Access in code:</strong></p>
            <div class="code-block">
              const apiUrl = import.meta.env.VITE_API_URL
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Development Commands -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>6. Development Commands</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>
                  <strong>npm run dev</strong><br/>
                  <small>Start development server</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>npm run build</strong><br/>
                  <small>Build for production</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>npx cap open android</strong><br/>
                  <small>Open Android Studio</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>npx cap open ios</strong><br/>
                  <small>Open Xcode</small>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <!-- Debugging Tips -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>7. Debugging Tips</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>
                  <strong>Browser DevTools</strong><br/>
                  <small>F12 or Cmd+Option+I for debugging</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Android Logcat</strong><br/>
                  <small>View logs: adb logcat</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>iOS Console</strong><br/>
                  <small>Xcode → Debug → Console</small>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToSesi7"
        >
          Next: Sesi 7 - Vue & Ionic Integration →
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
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

const goToSesi7 = () => {
  router.push('/sesi7-components');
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
