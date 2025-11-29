<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/sesi11-components"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 11: Modal Component</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Modal Dialogs</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Basic Modal -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Basic Modal</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Open a simple modal dialog.</p>
            <ion-button @click="openBasicModal">Open Modal</ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Modal with Data -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. Modal with Data Passing</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Pass data to modal and receive data back.</p>
            <ion-button @click="openDataModal">Open Data Modal</ion-button>
            <p class="ion-margin-top" v-if="modalData">
              <strong>Received:</strong> {{ modalData }}
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Modal with Form -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. Modal with Form</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Modal containing a form for user input.</p>
            <ion-button @click="openFormModal">Open Form Modal</ion-button>
            <p class="ion-margin-top" v-if="formData">
              <strong>Form Data:</strong> {{ formData }}
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Stacked Modals -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. Stacked Modals</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Open multiple modals on top of each other.</p>
            <ion-button @click="openFirstModal">Open First Modal</ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Modal Features -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Modal Features</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>
                  <strong>Dismissible</strong><br/>
                  <small>Close by swiping down or clicking backdrop</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Data Passing</strong><br/>
                  <small>Pass and receive data between components</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Animations</strong><br/>
                  <small>Smooth enter/exit animations</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Keyboard Support</strong><br/>
                  <small>ESC key to dismiss modal</small>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToCards"
        >
          Next: Card Layouts →
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, defineComponent } from 'vue';
import { useRouter } from 'vue-router';
import { modalController } from '@ionic/vue';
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

const modalData = ref('');
const formData = ref('');

const openBasicModal = async () => {
  const modal = await modalController.create({
    component: BasicModalContent,
  });
  await modal.present();
};

const openDataModal = async () => {
  const modal = await modalController.create({
    component: DataModalContent,
    componentProps: {
      data: 'Hello from parent!',
    },
  });
  const { data } = await modal.onDidDismiss();
  if (data) {
    modalData.value = data;
  }
  await modal.present();
};

const openFormModal = async () => {
  const modal = await modalController.create({
    component: FormModalContent,
  });
  const { data } = await modal.onDidDismiss();
  if (data) {
    formData.value = JSON.stringify(data);
  }
  await modal.present();
};

const openFirstModal = async () => {
  const modal = await modalController.create({
    component: FirstModalContent,
  });
  await modal.present();
};

const goToCards = () => {
  router.push('/sesi11-card');
};

// Modal content components - simplified to avoid TypeScript issues
const BasicModalContent = defineComponent({
  name: 'BasicModalContent',
  template: `
    <ion-page>
      <ion-header>
        <ion-toolbar>
          <ion-buttons slot="start">
            <ion-back-button></ion-back-button>
          </ion-buttons>
          <ion-title>Basic Modal</ion-title>
        </ion-toolbar>
      </ion-header>
      <ion-content class="ion-padding">
        <p>This is a basic modal dialog.</p>
        <ion-button @click="closeModal">Close</ion-button>
      </ion-content>
    </ion-page>
  `,
  setup() {
    const closeModal = async () => {
      await modalController.dismiss();
    };
    return { closeModal };
  },
});

const DataModalContent = defineComponent({
  name: 'DataModalContent',
  props: ['data'],
  template: `
    <ion-page>
      <ion-header>
        <ion-toolbar>
          <ion-buttons slot="start">
            <ion-back-button></ion-back-button>
          </ion-buttons>
          <ion-title>Data Modal</ion-title>
        </ion-toolbar>
      </ion-header>
      <ion-content class="ion-padding">
        <p><strong>Received:</strong> {{ data }}</p>
        <ion-button @click="sendData">Send Data Back</ion-button>
      </ion-content>
    </ion-page>
  `,
  setup() {
    const sendData = async () => {
      await modalController.dismiss('Data from modal');
    };
    return { sendData };
  },
});

const FormModalContent = defineComponent({
  name: 'FormModalContent',
  template: `
    <ion-page>
      <ion-header>
        <ion-toolbar>
          <ion-buttons slot="start">
            <ion-back-button></ion-back-button>
          </ion-buttons>
          <ion-title>Form Modal</ion-title>
        </ion-toolbar>
      </ion-header>
      <ion-content class="ion-padding">
        <ion-input v-model="name" label="Name" placeholder="Enter name"></ion-input>
        <ion-input v-model="email" label="Email" placeholder="Enter email" class="ion-margin-top"></ion-input>
        <ion-button @click="submitForm" class="ion-margin-top">Submit</ion-button>
      </ion-content>
    </ion-page>
  `,
  setup() {
    const name = ref('');
    const email = ref('');
    const submitForm = async () => {
      await modalController.dismiss({ name: name.value, email: email.value });
    };
    return { name, email, submitForm };
  },
});

const FirstModalContent = defineComponent({
  name: 'FirstModalContent',
  template: `
    <ion-page>
      <ion-header>
        <ion-toolbar>
          <ion-buttons slot="start">
            <ion-back-button></ion-back-button>
          </ion-buttons>
          <ion-title>First Modal</ion-title>
        </ion-toolbar>
      </ion-header>
      <ion-content class="ion-padding">
        <p>This is the first modal.</p>
        <ion-button @click="openSecond">Open Second Modal</ion-button>
      </ion-content>
    </ion-page>
  `,
  setup() {
    const openSecond = async () => {
      const modal = await modalController.create({
        component: SecondModalContent,
      });
      await modal.present();
    };
    return { openSecond };
  },
});

const SecondModalContent = defineComponent({
  name: 'SecondModalContent',
  template: `
    <ion-page>
      <ion-header>
        <ion-toolbar>
          <ion-buttons slot="start">
            <ion-back-button></ion-back-button>
          </ion-buttons>
          <ion-title>Second Modal</ion-title>
        </ion-toolbar>
      </ion-header>
      <ion-content class="ion-padding">
        <p>This is the second modal stacked on top!</p>
        <ion-button @click="closeModal">Close</ion-button>
      </ion-content>
    </ion-page>
  `,
  setup() {
    const closeModal = async () => {
      await modalController.dismiss();
    };
    return { closeModal };
  },
});
</script>

<style scoped></style>
