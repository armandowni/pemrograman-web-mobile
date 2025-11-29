<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 5: DOM & Refs</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Template Refs & DOM Access</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Template Refs -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Template Refs (ref)</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Access DOM elements directly using template refs</p>
            <ion-input
              ref="inputRef"
              placeholder="Type something..."
            ></ion-input>
            <ion-button @click="focusInput" class="ion-margin-top">
              Focus Input
            </ion-button>
            <ion-button @click="clearInput" color="secondary">
              Clear Input
            </ion-button>
            <p class="ion-margin-top" v-if="inputValue">
              <strong>Current value:</strong> {{ inputValue }}
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Multiple Refs -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. Multiple Refs</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Work with multiple DOM elements</p>
            <div ref="box1" class="ref-box" style="background-color: #ff6b6b;">
              Box 1
            </div>
            <div ref="box2" class="ref-box" style="background-color: #4ecdc4;">
              Box 2
            </div>
            <div ref="box3" class="ref-box" style="background-color: #45b7d1;">
              Box 3
            </div>
            <ion-button @click="toggleBoxes" class="ion-margin-top">
              Toggle Boxes Visibility
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Ref with v-for -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. Refs with v-for</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Using refs with lists</p>
            <ion-list>
              <ion-item
                v-for="(item, index) in items"
                :key="index"
                :ref="el => itemRefs[index] = el"
              >
                <ion-label>{{ item }}</ion-label>
              </ion-item>
            </ion-list>
            <ion-button @click="highlightFirstItem" class="ion-margin-top">
              Highlight First Item
            </ion-button>
            <ion-button @click="clearHighlight" color="secondary">
              Clear Highlight
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- DOM Manipulation -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. DOM Manipulation</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <div ref="dynamicBox" class="dynamic-box">
              <p>{{ dynamicContent }}</p>
            </div>
            <ion-button @click="updateContent" class="ion-margin-top">
              Update Content
            </ion-button>
            <ion-button @click="changeStyle" color="secondary">
              Change Style
            </ion-button>
            <ion-button @click="resetStyle" color="tertiary">
              Reset Style
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Component Refs -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>5. Component Refs</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Access component methods via refs</p>
            <ion-input
              ref="componentInputRef"
              placeholder="Type in component input..."
            ></ion-input>
            <ion-button @click="getComponentValue" class="ion-margin-top">
              Get Component Value
            </ion-button>
            <p class="ion-margin-top" v-if="componentValue">
              <strong>Component value:</strong> {{ componentValue }}
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToForm"
        >
          Next: Form & v-model →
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
  IonButtons,
  IonBackButton,
} from '@ionic/vue';

const router = useRouter();

// Refs
const inputRef = ref<any>(null);
const box1 = ref<HTMLElement | null>(null);
const box2 = ref<HTMLElement | null>(null);
const box3 = ref<HTMLElement | null>(null);
const itemRefs = ref<any[]>([]);
const dynamicBox = ref<HTMLElement | null>(null);
const componentInputRef = ref<any>(null);

// State
const inputValue = ref('');
const items = ref(['Item 1', 'Item 2', 'Item 3', 'Item 4']);
const dynamicContent = ref('Initial content');
const componentValue = ref('');
const boxesVisible = ref(true);

// Methods
const focusInput = () => {
  inputRef.value?.$el?.setFocus?.();
};

const clearInput = () => {
  inputValue.value = '';
  inputRef.value.value = '';
};

const toggleBoxes = () => {
  boxesVisible.value = !boxesVisible.value;
  if (box1.value) box1.value.style.display = boxesVisible.value ? 'block' : 'none';
  if (box2.value) box2.value.style.display = boxesVisible.value ? 'block' : 'none';
  if (box3.value) box3.value.style.display = boxesVisible.value ? 'block' : 'none';
};

const highlightFirstItem = () => {
  if (itemRefs.value[0]) {
    const element = itemRefs.value[0]?.$el;
    if (element) {
      element.style.backgroundColor = '#fff3cd';
      element.style.borderLeft = '4px solid #ffc107';
    }
  }
};

const clearHighlight = () => {
  itemRefs.value.forEach((ref: any) => {
    const element = ref?.$el;
    if (element) {
      element.style.backgroundColor = '';
      element.style.borderLeft = '';
    }
  });
};

const updateContent = () => {
  dynamicContent.value = `Updated at ${new Date().toLocaleTimeString()}`;
};

const changeStyle = () => {
  if (dynamicBox.value) {
    dynamicBox.value.style.backgroundColor = '#e8f5e9';
    dynamicBox.value.style.borderLeft = '4px solid #4caf50';
  }
};

const resetStyle = () => {
  if (dynamicBox.value) {
    dynamicBox.value.style.backgroundColor = '';
    dynamicBox.value.style.borderLeft = '';
  }
};

const getComponentValue = () => {
  componentValue.value = componentInputRef.value?.value || '';
};

const goToForm = () => {
  router.push('/sesi5-form');
};
</script>

<style scoped>
.ref-box {
  padding: 15px;
  margin: 10px 0;
  border-radius: 4px;
  color: white;
  font-weight: bold;
  transition: all 0.3s ease;
}

.dynamic-box {
  padding: 15px;
  margin: 10px 0;
  border-radius: 4px;
  background-color: #f5f5f5;
  border: 1px solid #ddd;
}
</style>
