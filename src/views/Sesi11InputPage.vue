<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/sesi11-components"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 11: Input Components</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Form Inputs & Validation</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Text Input -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Text Input</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-input
              v-model="form.username"
              label="Username"
              placeholder="Enter username"
              type="text"
            ></ion-input>
            <p class="ion-margin-top"><small>Value: {{ form.username }}</small></p>
          </ion-card-content>
        </ion-card>

        <!-- Email Input -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. Email Input with Validation</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-input
              v-model="form.email"
              label="Email"
              placeholder="Enter email"
              type="email"
            ></ion-input>
            <p class="ion-margin-top" v-if="form.email">
              <small :style="{ color: isValidEmail ? 'green' : 'red' }">
                {{ isValidEmail ? '✓ Valid email' : '✗ Invalid email' }}
              </small>
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Password Input -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. Password Input</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-input
              v-model="form.password"
              label="Password"
              placeholder="Enter password"
              :type="showPassword ? 'text' : 'password'"
            ></ion-input>
            <ion-button
              fill="clear"
              @click="showPassword = !showPassword"
              class="ion-margin-top"
            >
              {{ showPassword ? 'Hide' : 'Show' }} Password
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Number Input -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. Number Input</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-input
              v-model="form.age"
              label="Age"
              placeholder="Enter age"
              type="number"
              min="0"
              max="120"
            ></ion-input>
            <p class="ion-margin-top"><small>Value: {{ form.age }}</small></p>
          </ion-card-content>
        </ion-card>

        <!-- Textarea -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>5. Textarea</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-textarea
              v-model="form.message"
              label="Message"
              placeholder="Enter message..."
              :rows="4"
            ></ion-textarea>
            <p class="ion-margin-top">
              <small>Characters: {{ form.message.length }} / 500</small>
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Input with Clear Button -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>6. Input with Clear Button</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-input
              v-model="form.search"
              label="Search"
              placeholder="Type to search..."
              clearInput
            ></ion-input>
          </ion-card-content>
        </ion-card>

        <!-- Form Summary -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Form Data</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <pre>{{ JSON.stringify(form, null, 2) }}</pre>
            <ion-button @click="resetForm" class="ion-margin-top">
              Reset Form
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToLists"
        >
          Next: List Components →
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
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
  IonTextarea,
  IonButtons,
  IonBackButton,
} from '@ionic/vue';

const router = useRouter();

const showPassword = ref(false);
const form = ref({
  username: '',
  email: '',
  password: '',
  age: '' as string | number,
  message: '',
  search: '',
});

const isValidEmail = computed(() => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(form.value.email);
});

const resetForm = () => {
  form.value = {
    username: '',
    email: '',
    password: '',
    age: '',
    message: '',
    search: '',
  };
};

const goToLists = () => {
  router.push('/sesi11-list');
};
</script>

<style scoped>
pre {
  background-color: #f5f5f5;
  padding: 10px;
  border-radius: 4px;
  font-size: 12px;
  overflow-x: auto;
}
</style>
