<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/sesi4-router"></ion-back-button>
        </ion-buttons>
        <ion-title>Query Strings</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <div class="ion-padding">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Query String Parameters</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Query strings are optional parameters appended to the URL after a question mark (?). Multiple parameters are separated by ampersands (&).
            </p>
            <p style="color: #666; font-size: 14px">
              Example: /page?name=John&age=30&city=NYC
            </p>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Current Query Parameters</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item v-if="Object.keys($route.query).length > 0">
                <ion-label>Full Query String:</ion-label>
                <ion-text slot="end">{{ $route.fullPath }}</ion-text>
              </ion-item>
              <ion-item v-for="(value, key) in $route.query" :key="key">
                <ion-label>{{ key }}:</ion-label>
                <ion-text slot="end" color="primary">
                  <strong>{{ value }}</strong>
                </ion-text>
              </ion-item>
              <ion-item v-if="Object.keys($route.query).length === 0">
                <ion-label>No query parameters</ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Build Query String</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-input
              v-model="queryParams.name"
              label="Name"
              placeholder="Enter name"
            ></ion-input>
            <ion-input
              v-model="queryParams.age"
              label="Age"
              placeholder="Enter age"
              type="number"
              class="ion-margin-top"
            ></ion-input>
            <ion-input
              v-model="queryParams.city"
              label="City"
              placeholder="Enter city"
              class="ion-margin-top"
            ></ion-input>
            <ion-button
              expand="block"
              @click="navigateWithQuery"
              class="ion-margin-top"
            >
              Navigate with Query
            </ion-button>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Quick Examples</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi4-query?search=vue&sort=name')"
              class="ion-margin-bottom"
            >
              Search Vue (sorted by name)
            </ion-button>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi4-query?page=1&limit=10')"
              class="ion-margin-bottom"
            >
              Pagination (page 1, limit 10)
            </ion-button>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi4-query?filter=active&status=published')"
            >
              Filter (active, published)
            </ion-button>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Code Example</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <pre><code>// Access query parameters:
const name = route.query.name;
const age = route.query.age;

// Navigate with query:
router.push({
  path: '/search',
  query: { q: 'vue', sort: 'name' }
});

// Or using string:
router.push('/search?q=vue&sort=name');
</code></pre>
          </ion-card-content>
        </ion-card>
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
  IonText,
  IonButtons,
  IonBackButton,
} from '@ionic/vue';

const router = useRouter();

const queryParams = ref({
  name: '',
  age: '',
  city: '',
});

const navigateWithQuery = () => {
  const query: Record<string, string> = {};
  if (queryParams.value.name) query.name = queryParams.value.name;
  if (queryParams.value.age) query.age = queryParams.value.age;
  if (queryParams.value.city) query.city = queryParams.value.city;

  router.push({
    path: '/sesi4-query',
    query,
  });
};

const navigateTo = (path: string) => {
  router.push(path);
};
</script>

<style scoped>
pre {
  background-color: #f5f5f5;
  padding: 10px;
  border-radius: 4px;
  overflow-x: auto;
}

code {
  font-family: 'Courier New', monospace;
  font-size: 12px;
}
</style>
