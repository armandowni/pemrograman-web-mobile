<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 5: Event Handling</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Event Handling & Modifiers</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Basic Event Handling -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Basic Event Handling (@click)</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Event Count:</strong> {{ eventCount }}</p>
            <ion-button @click="handleClick">Click Me</ion-button>
            <ion-button @click="eventCount = 0" color="secondary">Reset</ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Event Modifiers: .prevent -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. Event Modifier: .prevent</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Click the link below - .prevent stops default behavior</p>
            <a href="https://example.com" @click.prevent="handlePrevent">
              Link with .prevent (won't navigate)
            </a>
            <p class="ion-margin-top" v-if="preventTriggered" style="color: green">
              ✓ .prevent worked! Link navigation was prevented.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Event Modifiers: .stop -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. Event Modifier: .stop</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Click the inner button - .stop prevents event bubbling</p>
            <div @click="handleOuter" style="border: 2px solid #ccc; padding: 10px; cursor: pointer;">
              <p>Outer div (click count: {{ outerClickCount }})</p>
              <ion-button @click.stop="handleInner">
                Inner button with .stop
              </ion-button>
              <p class="ion-margin-top"><small>Inner click count: {{ innerClickCount }}</small></p>
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Event Modifiers: .once -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. Event Modifier: .once</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>This button only responds to the first click</p>
            <ion-button @click.once="handleOnce">
              Click Once (only first click counts)
            </ion-button>
            <p class="ion-margin-top" v-if="onceTriggered" style="color: green">
              ✓ .once triggered! Further clicks won't trigger the handler.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Key Modifiers -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>5. Key Modifiers (@keyup.enter)</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Type and press Enter:</p>
            <ion-input
              v-model="keyInput"
              @keyup.enter="handleKeyEnter"
              placeholder="Type and press Enter..."
            ></ion-input>
            <p class="ion-margin-top" v-if="keyMessage">
              <strong>You entered:</strong> {{ keyMessage }}
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Multiple Modifiers -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>6. Multiple Modifiers</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Click the button with both .prevent and .stop</p>
            <div @click="handleMultiOuter" style="border: 2px solid #ccc; padding: 10px;">
              <p>Outer div</p>
              <a href="https://example.com" @click.prevent.stop="handleMulti">
                Link with .prevent.stop
              </a>
              <p class="ion-margin-top" v-if="multiTriggered" style="color: green">
                ✓ Both modifiers worked!
              </p>
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToDom"
        >
          Next: DOM & Refs →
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
  IonInput,
  IonButtons,
  IonBackButton,
} from '@ionic/vue';

const router = useRouter();

// State
const eventCount = ref(0);
const preventTriggered = ref(false);
const outerClickCount = ref(0);
const innerClickCount = ref(0);
const onceTriggered = ref(false);
const keyInput = ref('');
const keyMessage = ref('');
const multiTriggered = ref(false);

// Event handlers
const handleClick = () => {
  eventCount.value++;
};

const handlePrevent = () => {
  preventTriggered.value = true;
};

const handleOuter = () => {
  outerClickCount.value++;
};

const handleInner = () => {
  innerClickCount.value++;
};

const handleOnce = () => {
  onceTriggered.value = true;
};

const handleKeyEnter = () => {
  keyMessage.value = keyInput.value;
  keyInput.value = '';
};

const handleMultiOuter = () => {
  // This should not be called due to .stop on inner element
};

const handleMulti = () => {
  multiTriggered.value = true;
};

const goToDom = () => {
  router.push('/sesi5-dom');
};
</script>

<style scoped></style>
