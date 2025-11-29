<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 9: Composition API</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Composition API Fundamentals</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Overview -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Composition API Overview</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              The Composition API is a set of additive, function-based APIs that allow you to flexibly 
              compose component logic. It's an alternative to the Options API.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- ref() -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. ref() - Reactive Values</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Count:</strong> {{ count }}</p>
            <ion-button @click="count++">Increment</ion-button>
            <ion-button @click="count = 0" color="secondary">Reset</ion-button>
            <p class="ion-margin-top"><small>ref() creates a reactive reference to a value</small></p>
          </ion-card-content>
        </ion-card>

        <!-- reactive() -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. reactive() - Reactive Objects</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>User Data:</strong></p>
            <ion-list>
              <ion-item>
                <ion-label>Name: {{ user.name }}</ion-label>
              </ion-item>
              <ion-item>
                <ion-label>Age: {{ user.age }}</ion-label>
              </ion-item>
              <ion-item>
                <ion-label>Email: {{ user.email }}</ion-label>
              </ion-item>
            </ion-list>
            <ion-button @click="updateUser" class="ion-margin-top">
              Update User
            </ion-button>
            <p class="ion-margin-top"><small>reactive() creates a reactive object</small></p>
          </ion-card-content>
        </ion-card>

        <!-- computed() -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. computed() - Computed Properties</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>First Name:</strong> {{ firstName }}</p>
            <p><strong>Last Name:</strong> {{ lastName }}</p>
            <p><strong>Full Name (computed):</strong> {{ fullName }}</p>
            <ion-button @click="changeFirstName" class="ion-margin-top">
              Change First Name
            </ion-button>
            <p class="ion-margin-top"><small>computed() creates a reactive computed value</small></p>
          </ion-card-content>
        </ion-card>

        <!-- watch() -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. watch() - Watching Reactive Values</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Search Query:</strong></p>
            <ion-input
              v-model="searchQuery"
              placeholder="Type to search..."
            ></ion-input>
            <p class="ion-margin-top" v-if="searchMessage">
              <strong>Watch triggered:</strong> {{ searchMessage }}
            </p>
          </ion-card-content>
        </ion-card>

        <!-- watchEffect() -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>5. watchEffect() - Automatic Dependency Tracking</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Temperature:</strong> {{ temperature }}°C</p>
            <ion-button @click="temperature += 5">Increase</ion-button>
            <ion-button @click="temperature -= 5" color="secondary">Decrease</ion-button>
            <p class="ion-margin-top" v-if="tempStatus">
              <strong>Status:</strong> {{ tempStatus }}
            </p>
            <p class="ion-margin-top"><small>watchEffect() automatically tracks dependencies</small></p>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToLifecycle"
        >
          Next: Lifecycle Hooks →
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch, watchEffect } from 'vue';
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
  IonButtons,
  IonBackButton,
} from '@ionic/vue';

const router = useRouter();

// ref() - Reactive values
const count = ref(0);

// reactive() - Reactive objects
const user = reactive({
  name: 'John Doe',
  age: 25,
  email: 'john@example.com',
});

// computed() - Computed properties
const firstName = ref('John');
const lastName = ref('Doe');
const fullName = computed(() => `${firstName.value} ${lastName.value}`);

// watch() - Watching reactive values
const searchQuery = ref('');
const searchMessage = ref('');

watch(searchQuery, (newValue) => {
  searchMessage.value = `You searched for: "${newValue}"`;
});

// watchEffect() - Automatic dependency tracking
const temperature = ref(20);
const tempStatus = ref('');

watchEffect(() => {
  if (temperature.value > 30) {
    tempStatus.value = '🔥 Hot!';
  } else if (temperature.value < 10) {
    tempStatus.value = '❄️ Cold!';
  } else {
    tempStatus.value = '😊 Comfortable';
  }
});

// Methods
const updateUser = () => {
  user.name = 'Jane Smith';
  user.age = 28;
  user.email = 'jane@example.com';
};

const changeFirstName = () => {
  firstName.value = firstName.value === 'John' ? 'Jane' : 'John';
};

const goToLifecycle = () => {
  router.push('/sesi9-lifecycle');
};
</script>

<style scoped></style>
