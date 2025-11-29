<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/sesi3-basics"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 3: Computed & Watchers</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Computed Properties & Watchers</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Computed Properties Section -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Computed Properties</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              <strong>First Name:</strong>
              <ion-input
                v-model="firstName"
                placeholder="Enter first name"
              ></ion-input>
            </p>
            <p>
              <strong>Last Name:</strong>
              <ion-input
                v-model="lastName"
                placeholder="Enter last name"
              ></ion-input>
            </p>
            <p style="margin-top: 15px; font-size: 18px; color: #0070cc">
              <strong>Full Name (Computed):</strong> {{ fullName }}
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Computed with Getter & Setter -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. Computed with Getter & Setter</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              <strong>Price:</strong>
              <ion-input
                v-model.number="price"
                type="number"
                placeholder="Enter price"
              ></ion-input>
            </p>
            <p style="margin-top: 10px">
              <strong>Tax Rate (%):</strong>
              <ion-input
                v-model.number="taxRate"
                type="number"
                placeholder="Enter tax rate"
              ></ion-input>
            </p>
            <ion-list class="ion-margin-top">
              <ion-item>
                <ion-label>Price:</ion-label>
                <ion-text slot="end">${{ price.toFixed(2) }}</ion-text>
              </ion-item>
              <ion-item>
                <ion-label>Tax:</ion-label>
                <ion-text slot="end">${{ tax.toFixed(2) }}</ion-text>
              </ion-item>
              <ion-item>
                <ion-label><strong>Total:</strong></ion-label>
                <ion-text slot="end" color="success">
                  <strong>${{ total.toFixed(2) }}</strong>
                </ion-text>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <!-- Watchers Section -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. Watchers (watch)</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              <strong>Input Value:</strong>
              <ion-input
                v-model="watchValue"
                placeholder="Type to trigger watcher"
              ></ion-input>
            </p>
            <p style="margin-top: 10px; color: #666">
              <strong>Watch Log:</strong>
            </p>
            <ion-list>
              <ion-item v-for="(log, idx) in watchLogs" :key="idx">
                <ion-label>{{ log }}</ion-label>
              </ion-item>
            </ion-list>
            <ion-button @click="clearLogs" size="small" class="ion-margin-top">
              Clear Logs
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Deep Watch Example -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. Deep Watch (Nested Objects)</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              <strong>User Name:</strong>
              <ion-input
                v-model="user.name"
                placeholder="Enter name"
              ></ion-input>
            </p>
            <p>
              <strong>User Email:</strong>
              <ion-input
                v-model="user.email"
                placeholder="Enter email"
              ></ion-input>
            </p>
            <p style="margin-top: 10px; color: #666">
              <strong>Deep Watch Log:</strong>
            </p>
            <ion-list>
              <ion-item v-for="(log, idx) in deepWatchLogs" :key="idx">
                <ion-label>{{ log }}</ion-label>
              </ion-item>
            </ion-list>
            <ion-button @click="clearDeepLogs" size="small" class="ion-margin-top">
              Clear Logs
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToHome"
        >
          Back to Home
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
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

// Computed Properties Example
const firstName = ref('John');
const lastName = ref('Doe');

const fullName = computed(() => {
  return `${firstName.value} ${lastName.value}`;
});

// Computed with Getter & Setter
const price = ref(100);
const taxRate = ref(10);

const tax = computed(() => {
  return (price.value * taxRate.value) / 100;
});

const total = computed(() => {
  return price.value + tax.value;
});

// Watchers
const watchValue = ref('');
const watchLogs = ref<string[]>([]);

watch(watchValue, (newVal, oldVal) => {
  const timestamp = new Date().toLocaleTimeString();
  watchLogs.value.unshift(`${timestamp}: "${oldVal}" → "${newVal}"`);
  if (watchLogs.value.length > 5) {
    watchLogs.value.pop();
  }
});

const clearLogs = () => {
  watchLogs.value = [];
};

// Deep Watch
const user = ref({
  name: 'Alice',
  email: 'alice@example.com',
});
const deepWatchLogs = ref<string[]>([]);

watch(
  () => user.value,
  (newVal) => {
    const timestamp = new Date().toLocaleTimeString();
    deepWatchLogs.value.unshift(
      `${timestamp}: User updated - ${newVal.name} (${newVal.email})`
    );
    if (deepWatchLogs.value.length > 5) {
      deepWatchLogs.value.pop();
    }
  },
  { deep: true }
);

const clearDeepLogs = () => {
  deepWatchLogs.value = [];
};

const goToHome = () => {
  router.push('/home');
};
</script>

<style scoped></style>
