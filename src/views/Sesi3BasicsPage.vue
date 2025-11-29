<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 3: Vue Fundamentals</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Vue Basics</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Data Binding Section -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Data Binding & Interpolation</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Message:</strong> {{ message }}</p>
            <ion-input
              v-model="message"
              label="Edit message"
              placeholder="Type something..."
            ></ion-input>
          </ion-card-content>
        </ion-card>

        <!-- Directives Section -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. Conditional Rendering (v-if, v-show)</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-button @click="showContent = !showContent">
              Toggle Content
            </ion-button>
            <div v-if="showContent" class="ion-margin-top">
              <p style="color: green">✓ This content is shown with v-if</p>
            </div>
            <div v-show="!showContent" class="ion-margin-top">
              <p style="color: blue">✓ This content is shown with v-show</p>
            </div>
          </ion-card-content>
        </ion-card>

        <!-- List Rendering Section -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. List Rendering (v-for)</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item v-for="(item, index) in items" :key="index">
                <ion-label>{{ index + 1 }}. {{ item }}</ion-label>
              </ion-item>
            </ion-list>
            <ion-button @click="addItem" class="ion-margin-top">
              Add Item
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Event Handling Section -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. Event Handling (v-on / @)</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Click Count:</strong> {{ clickCount }}</p>
            <ion-button v-on:click="incrementCount">Click Me!</ion-button>
            <ion-button @click="resetCount" color="secondary">Reset</ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Attribute Binding Section -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>5. Attribute Binding (v-bind / :)</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-toggle
              v-model="isDisabled"
              label-placement="start"
            >
              Disable Button
            </ion-toggle>
            <ion-button :disabled="isDisabled" class="ion-margin-top">
              {{ isDisabled ? 'Disabled' : 'Enabled' }}
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Class Binding Section -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>6. Class Binding</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <div :class="{ 'highlight': isHighlighted }">
              <p>This text changes style based on state</p>
            </div>
            <ion-button @click="isHighlighted = !isHighlighted">
              Toggle Highlight
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToComputed"
        >
          Next: Computed Properties →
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
  IonList,
  IonItem,
  IonLabel,
  IonToggle,
  IonButtons,
  IonBackButton,
} from '@ionic/vue';

const router = useRouter();

// Data properties
const message = ref('Hello Vue 3!');
const showContent = ref(true);
const items = ref(['Item 1', 'Item 2', 'Item 3']);
const clickCount = ref(0);
const isDisabled = ref(false);
const isHighlighted = ref(false);

// Methods
const addItem = () => {
  items.value.push(`Item ${items.value.length + 1}`);
};

const incrementCount = () => {
  clickCount.value++;
};

const resetCount = () => {
  clickCount.value = 0;
};

const goToComputed = () => {
  router.push('/sesi3-computed');
};
</script>

<style scoped>
.highlight {
  background-color: #fff3cd;
  padding: 10px;
  border-radius: 4px;
  border-left: 4px solid #ffc107;
}
</style>
