<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/sesi4-router"></ion-back-button>
        </ion-buttons>
        <ion-title>Route Parameters</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <div class="ion-padding">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Dynamic Route Parameters</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Route parameters are dynamic segments of the URL path. They're defined with a colon (:) in the route definition.
            </p>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Current Parameter</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>ID Parameter:</ion-label>
                <ion-text slot="end" color="primary">
                  <strong>{{ $route.params.id }}</strong>
                </ion-text>
              </ion-item>
              <ion-item>
                <ion-label>Full Path:</ion-label>
                <ion-text slot="end">{{ $route.fullPath }}</ion-text>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Try Different Parameters</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-input
              v-model="inputId"
              label="Enter ID"
              placeholder="Type a number"
              type="number"
            ></ion-input>
            <ion-button
              expand="block"
              @click="navigateWithParam"
              class="ion-margin-top"
            >
              Navigate with ID: {{ inputId }}
            </ion-button>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Quick Navigation</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi4-params/1')"
              class="ion-margin-bottom"
            >
              User 1
            </ion-button>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi4-params/2')"
              class="ion-margin-bottom"
            >
              User 2
            </ion-button>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi4-params/3')"
            >
              User 3
            </ion-button>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Code Example</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <pre><code>// Route definition:
{ path: '/user/:id', component: UserPage }

// Access in component:
const id = route.params.id;

// Navigate:
router.push('/user/' + userId);
</code></pre>
          </ion-card-content>
        </ion-card>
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
  IonInput,
  IonList,
  IonItem,
  IonLabel,
  IonText,
  IonButtons,
  IonBackButton,
} from '@ionic/vue';

const router = useRouter();
const inputId = ref('');

const navigateWithParam = () => {
  if (inputId.value) {
    router.push(`/sesi4-params/${inputId.value}`);
  }
};

const navigateTo = (path: string) => {
  router.push(path);
};
</script>

<style scoped>
pre {
  background-color: #f5f5f5;
  padding: 10px;
  border-radius: 4px;
  overflow-x: auto;
}

code {
  font-family: 'Courier New', monospace;
  font-size: 12px;
}
</style>
