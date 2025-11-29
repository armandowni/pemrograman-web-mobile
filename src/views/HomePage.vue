<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Ionic + Vue Study</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Sessions (Sesi 3-15)</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <ion-card>
          <ion-card-header>
            <ion-card-title>Learning Path</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Complete learning path for Vue 3 + Ionic 8 + Vue Router. Each session builds on the previous one.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Sesi 3 -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Sesi 3: Vue Fundamentals</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Learn Vue basics: data binding, directives, computed properties, watchers, and event handling.</p>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi3-basics')"
              class="ion-margin-top"
            >
              Start Sesi 3
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Sesi 4 -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Sesi 4: Vue Router ⭐</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Master Vue Router: route definition, navigation, params, query strings, and lazy loading.</p>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi4-router')"
              class="ion-margin-top"
            >
              Start Sesi 4
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Sesi 5 -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Sesi 5: Event Handling & DOM</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Learn event modifiers, template refs, and form binding with v-model.</p>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi5-events')"
              class="ion-margin-top"
            >
              Start Sesi 5
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Sesi 6 -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Sesi 6: Ionic Setup</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Installation, configuration, and environment setup for Ionic projects.</p>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi6-setup')"
              class="ion-margin-top"
            >
              Start Sesi 6
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Sesi 7 -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Sesi 7: Vue & Ionic Integration</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Ionic components, buttons, FAB, layout, and responsive grid system.</p>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi7-components')"
              class="ion-margin-top"
            >
              Start Sesi 7
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Sesi 8 -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Sesi 8: Ionic Navigation ⭐</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Nested routes, tab-based navigation, side menus, and routing patterns.</p>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi8-structure')"
              class="ion-margin-top"
            >
              Start Sesi 8
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Sesi 9 -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Sesi 9: Composition API & Lifecycle</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Master Composition API, lifecycle hooks, and state management patterns.</p>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi9-composition')"
              class="ion-margin-top"
            >
              Start Sesi 9
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Sesi 10 -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Sesi 10: Layout & Theming</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Learn responsive design, CSS variables, and theming techniques.</p>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi10-layout')"
              class="ion-margin-top"
            >
              Start Sesi 10
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Sesi 11 -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Sesi 11: UI Components ⭐</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Advanced UI components: inputs, lists, alerts, modals, and cards.</p>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi11-components')"
              class="ion-margin-top"
            >
              Start Sesi 11
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Sesi 12 -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Sesi 12: Native APIs</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Access device features: camera, geolocation, and preferences.</p>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi12-native')"
              class="ion-margin-top"
            >
              Start Sesi 12
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Sesi 14 -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Sesi 14: Advanced Plugins ⭐</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Master Capacitor plugins: Camera, Geolocation, and advanced patterns.</p>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi14-plugins')"
              class="ion-margin-top"
            >
              Start Sesi 14
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Sesi 15 -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Sesi 15: Full App Integration ⭐</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Build complete applications: CRUD, API integration, PWA, and deployment.</p>
            <ion-button
              expand="block"
              @click="navigateTo('/sesi15-integration')"
              class="ion-margin-top"
            >
              Start Sesi 15
            </ion-button>
          </ion-card-content>
        </ion-card>

        <ion-card>
          <ion-card-header>
            <ion-card-title>Resources</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-button
              expand="block"
              fill="outline"
              href="https://docs.vuejs.id/v2/guide/index.html"
              target="_blank"
            >
              Vue 3 Documentation
            </ion-button>
            <ion-button
              expand="block"
              fill="outline"
              href="https://router.vuejs.org/"
              target="_blank"
              class="ion-margin-top"
            >
              Vue Router Guide
            </ion-button>
            <ion-button
              expand="block"
              fill="outline"
              href="https://ionicframework.com/docs/vue/overview"
              target="_blank"
              class="ion-margin-top"
            >
              Ionic Vue Docs
            </ion-button>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
} from '@ionic/vue';

const router = useRouter();

const navigateTo = (path: string) => {
  router.push(path);
};
</script>

<style scoped></style>
