# Code Snippets Reference - Ionic Vue Study

## Sesi 3: Vue Fundamentals

### Data Binding & Interpolation
```vue
<template>
  <!-- Text interpolation -->
  <p>{{ message }}</p>
  
  <!-- Attribute binding -->
  <div :id="dynamicId"></div>
  
  <!-- Two-way binding -->
  <input v-model="inputValue" />
</template>

<script setup lang="ts">
import { ref } from 'vue';

const message = ref('Hello Vue!');
const dynamicId = ref('my-id');
const inputValue = ref('');
</script>
```

### Conditional Rendering
```vue
<template>
  <!-- v-if: removes from DOM -->
  <div v-if="isVisible">Shown if true</div>
  
  <!-- v-else-if / v-else -->
  <div v-if="count > 0">Positive</div>
  <div v-else-if="count < 0">Negative</div>
  <div v-else>Zero</div>
  
  <!-- v-show: CSS display toggle -->
  <div v-show="isVisible">Always in DOM, hidden with CSS</div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const isVisible = ref(true);
const count = ref(5);
</script>
```

### List Rendering
```vue
<template>
  <!-- Basic v-for -->
  <ul>
    <li v-for="item in items" :key="item.id">
      {{ item.name }}
    </li>
  </ul>
  
  <!-- With index -->
  <div v-for="(item, index) in items" :key="index">
    {{ index }}: {{ item }}
  </div>
  
  <!-- Object iteration -->
  <div v-for="(value, key) in obj" :key="key">
    {{ key }}: {{ value }}
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const items = ref([
  { id: 1, name: 'Item 1' },
  { id: 2, name: 'Item 2' },
]);

const obj = ref({ name: 'John', age: 30 });
</script>
```

### Event Handling
```vue
<template>
  <!-- Basic click -->
  <button @click="handleClick">Click me</button>
  
  <!-- With arguments -->
  <button @click="handleClick('arg')">Click</button>
  
  <!-- Event modifiers -->
  <form @submit.prevent="handleSubmit">
    <input @keyup.enter="handleEnter" />
    <button @click.stop="handleClick">Stop propagation</button>
  </form>
  
  <!-- Multiple events -->
  <input @input="handleInput" @blur="handleBlur" />
</template>

<script setup lang="ts">
const handleClick = (arg?: string) => {
  console.log('Clicked', arg);
};

const handleSubmit = () => {
  console.log('Form submitted');
};

const handleEnter = () => {
  console.log('Enter pressed');
};

const handleInput = (e: Event) => {
  const value = (e.target as HTMLInputElement).value;
  console.log('Input:', value);
};

const handleBlur = () => {
  console.log('Input blurred');
};
</script>
```

### Computed Properties
```vue
<template>
  <p>Full Name: {{ fullName }}</p>
  <p>Price: ${{ total }}</p>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const firstName = ref('John');
const lastName = ref('Doe');

// Read-only computed
const fullName = computed(() => {
  return `${firstName.value} ${lastName.value}`;
});

// Computed with getter & setter
const price = ref(100);
const taxRate = ref(0.1);

const total = computed({
  get: () => price.value * (1 + taxRate.value),
  set: (newTotal) => {
    price.value = newTotal / (1 + taxRate.value);
  },
});
</script>
```

### Watchers
```vue
<script setup lang="ts">
import { ref, watch } from 'vue';

const message = ref('');
const user = ref({ name: 'John', email: 'john@example.com' });

// Simple watcher
watch(message, (newVal, oldVal) => {
  console.log(`Changed from "${oldVal}" to "${newVal}"`);
});

// Deep watch for nested objects
watch(
  () => user.value,
  (newVal) => {
    console.log('User updated:', newVal);
  },
  { deep: true }
);

// Multiple sources
watch([message, user], ([newMsg, newUser]) => {
  console.log('Either changed');
});

// Immediate execution
watch(
  message,
  (newVal) => {
    console.log('Initial and on change:', newVal);
  },
  { immediate: true }
);
</script>
```

---

## Sesi 4: Vue Router

### Route Definition
```typescript
// src/router/index.ts
import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/home',
  },
  {
    path: '/home',
    name: 'Home',
    component: () => import('../views/HomePage.vue'),
  },
  {
    path: '/user/:id',
    name: 'User',
    component: () => import('../views/UserPage.vue'),
  },
  {
    path: '/search',
    name: 'Search',
    component: () => import('../views/SearchPage.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/NotFoundPage.vue'),
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
```

### Navigation Methods
```vue
<template>
  <button @click="goHome">Go Home</button>
  <button @click="goToUser(123)">Go to User 123</button>
  <button @click="goBack">Back</button>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

// router.push() - adds to history
const goHome = () => {
  router.push('/home');
};

// With route name
const goToUser = (id: number) => {
  router.push({
    name: 'User',
    params: { id },
  });
};

// With query parameters
const search = () => {
  router.push({
    path: '/search',
    query: { q: 'vue', sort: 'name' },
  });
};

// router.replace() - replaces history
const replace = () => {
  router.replace('/home');
};

// router.back() - go back
const goBack = () => {
  router.back();
};
</script>
```

### Route Parameters
```vue
<template>
  <p>User ID: {{ $route.params.id }}</p>
  <p>Full Path: {{ $route.fullPath }}</p>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';

const route = useRoute();

// Access parameters
const userId = route.params.id;

// Watch for parameter changes
import { watch } from 'vue';

watch(
  () => route.params.id,
  (newId) => {
    console.log('User ID changed to:', newId);
  }
);
</script>
```

### Query Strings
```vue
<template>
  <p>Search: {{ $route.query.q }}</p>
  <p>Sort: {{ $route.query.sort }}</p>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();

// Access query parameters
const searchQuery = route.query.q as string;
const sortBy = route.query.sort as string;

// Navigate with query
const search = (q: string) => {
  router.push({
    path: '/search',
    query: { q, sort: 'name' },
  });
};

// Or using string
const simpleSearch = () => {
  router.push('/search?q=vue&sort=date');
};
</script>
```

### Lazy Loading
```typescript
// Method 1: Dynamic import in route definition
const routes: Array<RouteRecordRaw> = [
  {
    path: '/about',
    component: () => import('../views/About.vue'),
  },
];

// Method 2: defineAsyncComponent
import { defineAsyncComponent } from 'vue';

const About = defineAsyncComponent(() =>
  import('../views/About.vue')
);

// Method 3: Webpack magic comments for chunk naming
const routes: Array<RouteRecordRaw> = [
  {
    path: '/about',
    component: () =>
      import(
        /* webpackChunkName: "about" */
        '../views/About.vue'
      ),
  },
  {
    path: '/contact',
    component: () =>
      import(
        /* webpackChunkName: "contact" */
        '../views/Contact.vue'
      ),
  },
];
```

### Nested Routes
```typescript
const routes: Array<RouteRecordRaw> = [
  {
    path: '/admin',
    component: () => import('../views/AdminLayout.vue'),
    children: [
      {
        path: 'dashboard',
        component: () => import('../views/AdminDashboard.vue'),
      },
      {
        path: 'users',
        component: () => import('../views/AdminUsers.vue'),
      },
      {
        path: 'settings',
        component: () => import('../views/AdminSettings.vue'),
      },
    ],
  },
];
```

### Route Guards (Navigation Guards)
```typescript
// Global before guard
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !isAuthenticated()) {
    next('/login');
  } else {
    next();
  }
});

// Per-route guard
const routes: Array<RouteRecordRaw> = [
  {
    path: '/admin',
    component: () => import('../views/Admin.vue'),
    beforeEnter: (to, from, next) => {
      if (isAdmin()) {
        next();
      } else {
        next('/');
      }
    },
  },
];

// Component-level guards
import { onBeforeRouteLeave, onBeforeRouteUpdate } from 'vue-router';

onBeforeRouteLeave((to, from) => {
  if (hasUnsavedChanges()) {
    return confirm('You have unsaved changes. Leave anyway?');
  }
});

onBeforeRouteUpdate((to, from) => {
  console.log('Route updated');
});
```

---

## Ionic Components with Vue

### Basic Structure
```vue
<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button></ion-back-button>
        </ion-buttons>
        <ion-title>Page Title</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Page Title</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Content here -->
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonBackButton,
} from '@ionic/vue';
</script>
```

### Common Components
```vue
<template>
  <!-- Button -->
  <ion-button @click="handleClick">Click me</ion-button>
  <ion-button expand="block">Full width</ion-button>
  <ion-button color="primary">Primary</ion-button>

  <!-- Input -->
  <ion-input
    v-model="text"
    label="Name"
    placeholder="Enter name"
  ></ion-input>

  <!-- List -->
  <ion-list>
    <ion-item v-for="item in items" :key="item.id">
      <ion-label>{{ item.name }}</ion-label>
    </ion-item>
  </ion-list>

  <!-- Card -->
  <ion-card>
    <ion-card-header>
      <ion-card-title>Title</ion-card-title>
    </ion-card-header>
    <ion-card-content>Content</ion-card-content>
  </ion-card>

  <!-- Toggle -->
  <ion-toggle v-model="isEnabled">Enable feature</ion-toggle>

  <!-- Alert -->
  <ion-button @click="showAlert">Show Alert</ion-button>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { alertController } from '@ionic/vue';
import {
  IonButton,
  IonInput,
  IonList,
  IonItem,
  IonLabel,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonToggle,
} from '@ionic/vue';

const text = ref('');
const isEnabled = ref(false);

const showAlert = async () => {
  const alert = await alertController.create({
    header: 'Alert',
    message: 'This is an alert message',
    buttons: ['OK'],
  });
  await alert.present();
};
</script>
```

---

## Common Patterns

### API Fetching
```typescript
import { ref } from 'vue';

const data = ref(null);
const loading = ref(false);
const error = ref(null);

const fetchData = async () => {
  loading.value = true;
  try {
    const response = await fetch('/api/data');
    if (!response.ok) throw new Error('Failed to fetch');
    data.value = await response.json();
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Unknown error';
  } finally {
    loading.value = false;
  }
};

// Call on component mount
import { onMounted } from 'vue';
onMounted(() => {
  fetchData();
});
```

### Form Handling
```vue
<template>
  <form @submit.prevent="handleSubmit">
    <ion-input
      v-model="form.name"
      label="Name"
      required
    ></ion-input>
    <ion-input
      v-model="form.email"
      label="Email"
      type="email"
      required
    ></ion-input>
    <ion-button type="submit" expand="block">Submit</ion-button>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const form = ref({
  name: '',
  email: '',
});

const handleSubmit = () => {
  console.log('Form data:', form.value);
  // Send to server
};
</script>
```

### Local Storage
```typescript
import { ref, watch } from 'vue';

const count = ref(0);

// Load from storage
const loadCount = () => {
  const stored = localStorage.getItem('count');
  if (stored) count.value = parseInt(stored);
};

// Save to storage
watch(count, (newVal) => {
  localStorage.setItem('count', newVal.toString());
});

loadCount();
```

---

**More snippets will be added as sessions progress!**
