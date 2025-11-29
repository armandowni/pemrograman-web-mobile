<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/sesi11-components"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 11: Alerts & Toasts</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Alerts & Notifications</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Basic Alert -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Basic Alert</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-button @click="showBasicAlert">Show Alert</ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Confirmation Alert -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. Confirmation Alert</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-button @click="showConfirmAlert">Show Confirmation</ion-button>
            <p class="ion-margin-top" v-if="confirmResult">
              <strong>Result:</strong> {{ confirmResult }}
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Prompt Alert -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. Prompt Alert</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-button @click="showPromptAlert">Show Prompt</ion-button>
            <p class="ion-margin-top" v-if="promptResult">
              <strong>You entered:</strong> {{ promptResult }}
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Alert with Multiple Buttons -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. Alert with Multiple Buttons</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-button @click="showMultiButtonAlert">Show Options</ion-button>
            <p class="ion-margin-top" v-if="multiButtonResult">
              <strong>Selected:</strong> {{ multiButtonResult }}
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Toast Notification -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>5. Toast Notification</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-button @click="showToast('Success!', 'success')">Success Toast</ion-button>
            <ion-button @click="showToast('Warning!', 'warning')" color="warning">Warning Toast</ion-button>
            <ion-button @click="showToast('Error!', 'danger')" color="danger">Error Toast</ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Loading Indicator -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>6. Loading Indicator</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-button @click="showLoading">Show Loading</ion-button>
            <p class="ion-margin-top"><small>Loading will auto-dismiss after 2 seconds</small></p>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToModal"
        >
          Next: Modal Component →
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { alertController, toastController, loadingController } from '@ionic/vue';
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
  IonButtons,
  IonBackButton,
} from '@ionic/vue';

const router = useRouter();

const confirmResult = ref('');
const promptResult = ref('');
const multiButtonResult = ref('');

const showBasicAlert = async () => {
  const alert = await alertController.create({
    header: 'Alert',
    message: 'This is a basic alert!',
    buttons: ['OK'],
  });
  await alert.present();
};

const showConfirmAlert = async () => {
  const alert = await alertController.create({
    header: 'Confirm',
    message: 'Do you want to continue?',
    buttons: [
      {
        text: 'Cancel',
        role: 'cancel',
        handler: () => {
          confirmResult.value = 'Cancelled';
        },
      },
      {
        text: 'OK',
        role: 'confirm',
        handler: () => {
          confirmResult.value = 'Confirmed';
        },
      },
    ],
  });
  await alert.present();
};

const showPromptAlert = async () => {
  const alert = await alertController.create({
    header: 'Enter Name',
    inputs: [
      {
        name: 'name',
        type: 'text',
        placeholder: 'Enter your name',
      },
    ],
    buttons: [
      {
        text: 'Cancel',
        role: 'cancel',
      },
      {
        text: 'OK',
        role: 'confirm',
        handler: (data) => {
          promptResult.value = data.name || 'No name entered';
        },
      },
    ],
  });
  await alert.present();
};

const showMultiButtonAlert = async () => {
  const alert = await alertController.create({
    header: 'Choose an option',
    buttons: [
      {
        text: 'Option 1',
        handler: () => {
          multiButtonResult.value = 'Option 1 selected';
        },
      },
      {
        text: 'Option 2',
        handler: () => {
          multiButtonResult.value = 'Option 2 selected';
        },
      },
      {
        text: 'Option 3',
        handler: () => {
          multiButtonResult.value = 'Option 3 selected';
        },
      },
    ],
  });
  await alert.present();
};

const showToast = async (message: string, color: string) => {
  const toast = await toastController.create({
    message,
    duration: 2000,
    position: 'bottom',
    color,
  });
  await toast.present();
};

const showLoading = async () => {
  const loading = await loadingController.create({
    message: 'Loading...',
    duration: 2000,
  });
  await loading.present();
};

const goToModal = () => {
  router.push('/sesi11-modal');
};
</script>

<style scoped></style>
