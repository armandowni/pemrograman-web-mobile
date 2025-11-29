<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/sesi11-components"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 11: List Components</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Lists & Item Interactions</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Basic List -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Basic List</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item v-for="(item, index) in basicItems" :key="index">
                <ion-label>{{ item }}</ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <!-- List with Avatars -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. List with Avatars</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item v-for="user in users" :key="user.id">
                <ion-label>
                  <h2>{{ user.name }}</h2>
                  <p>{{ user.email }}</p>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <!-- List with Buttons -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. List with Action Buttons</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item v-for="item in actionItems" :key="item.id">
                <ion-label>{{ item.name }}</ion-label>
                <ion-button slot="end" fill="clear" color="primary">
                  Edit
                </ion-button>
                <ion-button slot="end" fill="clear" color="danger">
                  Delete
                </ion-button>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <!-- Grouped List -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. Grouped List</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list-header>
              <ion-label><strong>Fruits</strong></ion-label>
            </ion-list-header>
            <ion-list>
              <ion-item v-for="fruit in fruits" :key="fruit">
                <ion-label>{{ fruit }}</ion-label>
              </ion-item>
            </ion-list>
            
            <ion-list-header class="ion-margin-top">
              <ion-label><strong>Vegetables</strong></ion-label>
            </ion-list-header>
            <ion-list>
              <ion-item v-for="veg in vegetables" :key="veg">
                <ion-label>{{ veg }}</ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <!-- Searchable List -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>5. Searchable List</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-input
              v-model="searchTerm"
              placeholder="Search items..."
            ></ion-input>
            <ion-list class="ion-margin-top">
              <ion-item v-for="item in filteredItems" :key="item">
                <ion-label>{{ item }}</ion-label>
              </ion-item>
            </ion-list>
            <p v-if="filteredItems.length === 0" class="ion-margin-top">
              No items found
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToAlerts"
        >
          Next: Alerts & Toasts →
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
  IonList,
  IonListHeader,
  IonItem,
  IonLabel,
  IonInput,
  IonButtons,
  IonBackButton,
} from '@ionic/vue';

const router = useRouter();

const basicItems = ref(['Item 1', 'Item 2', 'Item 3', 'Item 4']);

const users = ref([
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com' },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com' },
  { id: 3, name: 'Carol White', email: 'carol@example.com' },
]);

const actionItems = ref([
  { id: 1, name: 'Task 1' },
  { id: 2, name: 'Task 2' },
  { id: 3, name: 'Task 3' },
]);

const fruits = ref(['Apple', 'Banana', 'Orange', 'Mango']);
const vegetables = ref(['Carrot', 'Broccoli', 'Spinach', 'Tomato']);

const searchTerm = ref('');
const allItems = ref(['Apple', 'Apricot', 'Banana', 'Blueberry', 'Cherry', 'Carrot', 'Cucumber']);

const filteredItems = computed(() => {
  if (!searchTerm.value) return allItems.value;
  return allItems.value.filter(item =>
    item.toLowerCase().includes(searchTerm.value.toLowerCase())
  );
});

const goToAlerts = () => {
  router.push('/sesi11-alert');
};
</script>

<style scoped></style>
