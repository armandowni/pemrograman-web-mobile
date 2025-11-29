<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/sesi4-router"></ion-back-button>
        </ion-buttons>
        <ion-title>Basic Routing</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <div class="ion-padding">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Basic Routing Concepts</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Basic routing involves defining routes and navigating between them using router.push() or &lt;router-link&gt;.
            </p>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Navigation Methods</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>
                  <strong>router.push()</strong>
                  <p>Navigate to a new route (adds to history)</p>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>router.replace()</strong>
                  <p>Replace current route (no history)</p>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>router.back()</strong>
                  <p>Go back in history</p>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>&lt;router-link&gt;</strong>
                  <p>Declarative navigation component</p>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Try Navigation</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-button
              expand="block"
              @click="pushRoute"
              class="ion-margin-bottom"
            >
              router.push() - Add to History
            </ion-button>
            <ion-button
              expand="block"
              @click="replaceRoute"
              color="secondary"
              class="ion-margin-bottom"
            >
              router.replace() - Replace History
            </ion-button>
            <ion-button
              expand="block"
              @click="goBack"
              color="tertiary"
            >
              router.back() - Go Back
            </ion-button>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Code Example</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <pre><code>// In your component:
import {{ useRouter }} from 'vue-router';

const router = useRouter();

// Navigate
router.push('/path');
router.replace('/path');
router.back();</code></pre>
          </ion-card-content>
        </ion-card>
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

const pushRoute = () => {
  router.push('/sesi4-params/456');
};

const replaceRoute = () => {
  router.replace('/sesi4-query?demo=true');
};

const goBack = () => {
  router.back();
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
