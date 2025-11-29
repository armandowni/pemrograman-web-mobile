<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 9: Lifecycle Hooks</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Component Lifecycle Hooks</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Overview -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Lifecycle Hooks Overview</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Lifecycle hooks allow you to run code at specific stages of a component's life. 
              Each component instance goes through a series of initialization steps.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- onBeforeMount -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. onBeforeMount()</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Called right before the component is mounted. The component is not yet in the DOM.
            </p>
            <p class="ion-margin-top"><strong>Status:</strong> {{ lifecycleLog.beforeMount }}</p>
          </ion-card-content>
        </ion-card>

        <!-- onMounted -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. onMounted()</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Called after the component is mounted. The component is now in the DOM. 
              Perfect for API calls and DOM manipulation.
            </p>
            <p class="ion-margin-top"><strong>Status:</strong> {{ lifecycleLog.mounted }}</p>
          </ion-card-content>
        </ion-card>

        <!-- onBeforeUpdate -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. onBeforeUpdate()</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Called before the component updates due to reactive data changes.
            </p>
            <p class="ion-margin-top"><strong>Status:</strong> {{ lifecycleLog.beforeUpdate }}</p>
          </ion-card-content>
        </ion-card>

        <!-- onUpdated -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. onUpdated()</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Called after the component updates. The DOM has been updated.
            </p>
            <p class="ion-margin-top"><strong>Status:</strong> {{ lifecycleLog.updated }}</p>
            <p><strong>Update Count:</strong> {{ updateCount }}</p>
            <ion-button @click="triggerUpdate" class="ion-margin-top">
              Trigger Update
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- onBeforeUnmount -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>5. onBeforeUnmount()</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Called right before the component is unmounted. Component is still functional.
            </p>
            <p class="ion-margin-top"><strong>Status:</strong> {{ lifecycleLog.beforeUnmount }}</p>
          </ion-card-content>
        </ion-card>

        <!-- onUnmounted -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>6. onUnmounted()</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Called after the component is unmounted. Perfect for cleanup (remove listeners, timers, etc).
            </p>
            <p class="ion-margin-top"><strong>Status:</strong> {{ lifecycleLog.unmounted }}</p>
          </ion-card-content>
        </ion-card>

        <!-- Lifecycle Diagram -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Lifecycle Diagram</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <div class="lifecycle-diagram">
              <div class="step">1. beforeMount</div>
              <div class="arrow">↓</div>
              <div class="step">2. mounted</div>
              <div class="arrow">↓</div>
              <div class="step">3. beforeUpdate</div>
              <div class="arrow">↓</div>
              <div class="step">4. updated</div>
              <div class="arrow">↓</div>
              <div class="step">5. beforeUnmount</div>
              <div class="arrow">↓</div>
              <div class="step">6. unmounted</div>
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToState"
        >
          Next: State Management →
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, reactive, onBeforeMount, onMounted, onBeforeUpdate, onUpdated, onBeforeUnmount, onUnmounted } from 'vue';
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
  IonButtons,
  IonBackButton,
} from '@ionic/vue';

const router = useRouter();

const updateCount = ref(0);
const lifecycleLog = reactive({
  beforeMount: '✓ Called',
  mounted: '✓ Called',
  beforeUpdate: '⏳ Waiting for update...',
  updated: '⏳ Waiting for update...',
  beforeUnmount: '⏳ Waiting for unmount...',
  unmounted: '⏳ Waiting for unmount...',
});

// Lifecycle hooks
onBeforeMount(() => {
  lifecycleLog.beforeMount = '✓ Called (before DOM insertion)';
});

onMounted(() => {
  lifecycleLog.mounted = '✓ Called (component in DOM)';
});

onBeforeUpdate(() => {
  lifecycleLog.beforeUpdate = `✓ Called (before update #${updateCount.value})`;
});

onUpdated(() => {
  lifecycleLog.updated = `✓ Called (after update #${updateCount.value})`;
});

onBeforeUnmount(() => {
  lifecycleLog.beforeUnmount = '✓ Called (before removal)';
});

onUnmounted(() => {
  lifecycleLog.unmounted = '✓ Called (after removal)';
});

// Methods
const triggerUpdate = () => {
  updateCount.value++;
};

const goToState = () => {
  router.push('/sesi9-state');
};
</script>

<style scoped>
.lifecycle-diagram {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.step {
  background-color: #3880ff;
  color: white;
  padding: 10px 20px;
  border-radius: 4px;
  font-weight: bold;
  min-width: 150px;
  text-align: center;
}

.arrow {
  font-size: 20px;
  color: #3880ff;
}
</style>
