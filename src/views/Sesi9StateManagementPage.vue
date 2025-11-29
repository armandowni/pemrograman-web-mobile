<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 9: State Management</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Simple State Management</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Overview -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>State Management Patterns</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              State management is about managing application data in a predictable way. 
              This example shows a simple composable-based approach.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Local State -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Local Component State</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Local Counter:</strong> {{ localCounter }}</p>
            <ion-button @click="localCounter++">Increment</ion-button>
            <ion-button @click="localCounter = 0" color="secondary">Reset</ion-button>
            <p class="ion-margin-top"><small>State is local to this component</small></p>
          </ion-card-content>
        </ion-card>

        <!-- Shared State (Composable) -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. Shared State with Composable</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Shared Counter:</strong> {{ sharedStore.count }}</p>
            <ion-button @click="sharedStore.increment()">Increment</ion-button>
            <ion-button @click="sharedStore.decrement()">Decrement</ion-button>
            <ion-button @click="sharedStore.reset()" color="secondary">Reset</ion-button>
            <p class="ion-margin-top"><small>This state can be shared across components</small></p>
          </ion-card-content>
        </ion-card>

        <!-- Todo List State -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. Complex State: Todo List</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-input
              v-model="newTodo"
              placeholder="Add a new todo..."
              @keyup.enter="addTodo"
            ></ion-input>
            <ion-button @click="addTodo" class="ion-margin-top">Add Todo</ion-button>
            
            <ion-list class="ion-margin-top">
              <ion-item v-for="(todo, index) in todos" :key="index">
                <ion-checkbox
                  :checked="todo.completed"
                  @ionChange="toggleTodo(index)"
                  label-placement="start"
                ></ion-checkbox>
                <ion-label :class="{ completed: todo.completed }">
                  {{ todo.text }}
                </ion-label>
                <ion-button
                  slot="end"
                  fill="clear"
                  color="danger"
                  @click="removeTodo(index)"
                >
                  Delete
                </ion-button>
              </ion-item>
            </ion-list>
            <p class="ion-margin-top">
              <strong>Total:</strong> {{ todos.length }} | 
              <strong>Completed:</strong> {{ completedCount }}
            </p>
          </ion-card-content>
        </ion-card>

        <!-- State Patterns -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>State Management Patterns</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>
                  <strong>Local State</strong><br/>
                  <small>Component-level state with ref/reactive</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Composable Pattern</strong><br/>
                  <small>Reusable logic with shared state</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Provide/Inject</strong><br/>
                  <small>Share state across component tree</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Pinia (recommended)</strong><br/>
                  <small>Centralized state management library</small>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToSesi10"
        >
          Next: Sesi 10 - Layout & Theming →
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue';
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
  IonCheckbox,
  IonButtons,
  IonBackButton,
} from '@ionic/vue';

const router = useRouter();

// Local state
const localCounter = ref(0);

// Shared store (simple composable pattern)
const sharedStore = reactive({
  count: 0,
  increment() {
    this.count++;
  },
  decrement() {
    this.count--;
  },
  reset() {
    this.count = 0;
  },
});

// Todo state
interface Todo {
  text: string;
  completed: boolean;
}

const newTodo = ref('');
const todos = ref<Todo[]>([
  { text: 'Learn Vue 3', completed: true },
  { text: 'Learn Ionic', completed: true },
  { text: 'Build an app', completed: false },
]);

const completedCount = computed(() => {
  return todos.value.filter(todo => todo.completed).length;
});

// Methods
const addTodo = () => {
  if (newTodo.value.trim()) {
    todos.value.push({
      text: newTodo.value,
      completed: false,
    });
    newTodo.value = '';
  }
};

const toggleTodo = (index: number) => {
  todos.value[index].completed = !todos.value[index].completed;
};

const removeTodo = (index: number) => {
  todos.value.splice(index, 1);
};

const goToSesi10 = () => {
  router.push('/sesi10-layout');
};
</script>

<style scoped>
.completed {
  text-decoration: line-through;
  opacity: 0.6;
}
</style>
