<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 11: UI Components</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Advanced UI Components</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Overview -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Sesi 11: UI Components ⭐</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Master advanced Ionic UI components including inputs, alerts, lists, 
              modals, and cards with routing integration.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Input Components -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Input Components</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Learn about IonInput, IonTextarea, and form validation.</p>
            <ion-button
              expand="block"
              @click="goToInputs"
              class="ion-margin-top"
            >
              View Input Examples →
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- List Components -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. List Components</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Explore IonList, IonItem, IonItemSliding, and swipe actions.</p>
            <ion-button
              expand="block"
              @click="goToLists"
              class="ion-margin-top"
            >
              View List Examples →
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Alert & Toast -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. Alerts & Toasts</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Display alerts, confirmations, and toast notifications.</p>
            <ion-button
              expand="block"
              @click="goToAlerts"
              class="ion-margin-top"
            >
              View Alert Examples →
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Modal Component -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. Modal Component</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Create modal dialogs with routing and data passing.</p>
            <ion-button
              expand="block"
              @click="goToModal"
              class="ion-margin-top"
            >
              View Modal Examples →
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Card Layouts -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>5. Card Layouts</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Design beautiful card-based layouts and content organization.</p>
            <ion-button
              expand="block"
              @click="goToCards"
              class="ion-margin-top"
            >
              View Card Examples →
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Component Features -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Component Features</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>
                  <strong>Form Validation</strong><br/>
                  <small>Built-in validation patterns</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Accessibility</strong><br/>
                  <small>ARIA labels and keyboard support</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Touch Gestures</strong><br/>
                  <small>Swipe, tap, and long-press support</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Animations</strong><br/>
                  <small>Smooth transitions and effects</small>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToInputs"
        >
          Start: Input Components →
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

const goToInputs = () => {
  router.push('/sesi11-input');
};

const goToLists = () => {
  router.push('/sesi11-list');
};

const goToAlerts = () => {
  router.push('/sesi11-alert');
};

const goToModal = () => {
  router.push('/sesi11-modal');
};

const goToCards = () => {
  router.push('/sesi11-card');
};
</script>

<style scoped></style>
