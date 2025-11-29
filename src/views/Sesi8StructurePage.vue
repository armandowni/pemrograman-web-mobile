<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 8: Ionic Navigation</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Directory Structure & Navigation Patterns</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Overview -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Ionic Navigation Patterns</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Sesi 8 focuses on advanced routing patterns specific to Ionic applications.
              Learn about nested routes, tab-based navigation, and side menus.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Directory Structure -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Recommended Directory Structure</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <div class="code-block">
              src/<br/>
              ├── views/<br/>
              │   ├── HomePage.vue<br/>
              │   ├── TabsPage.vue (parent)<br/>
              │   ├── Tab1Page.vue<br/>
              │   ├── Tab2Page.vue<br/>
              │   ├── Tab3Page.vue<br/>
              │   ├── MenuPage.vue<br/>
              │   └── MenuDetailPage.vue<br/>
              ├── router/<br/>
              │   └── index.ts<br/>
              └── components/<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;├── TabNavigation.vue<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;└── MenuDrawer.vue
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Nested Routes -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. Nested Routes (Children)</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Router Configuration:</strong></p>
            <div class="code-block">
              {<br/>
              &nbsp;&nbsp;path: '/tabs',<br/>
              &nbsp;&nbsp;component: TabsPage,<br/>
              &nbsp;&nbsp;children: [<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;{<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;path: 'tab1',<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;component: Tab1Page<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;},<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;{<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;path: 'tab2',<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;component: Tab2Page<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;}<br/>
              &nbsp;&nbsp;]<br/>
              }
            </div>
          </ion-card-content>
        </ion-card>

        <!-- IonTabs Component -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. IonTabs Component</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Key Features:</strong></p>
            <ion-list>
              <ion-item>
                <ion-label>Tab bar at bottom (mobile) or top</ion-label>
              </ion-item>
              <ion-item>
                <ion-label>Swipe between tabs</ion-label>
              </ion-item>
              <ion-item>
                <ion-label>Lazy loading support</ion-label>
              </ion-item>
              <ion-item>
                <ion-label>Icons and labels</ion-label>
              </ion-item>
            </ion-list>
            <ion-button @click="goToTabs" class="ion-margin-top">
              View Tabs Example →
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- IonMenu Component -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. IonMenu (Side Drawer)</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Key Features:</strong></p>
            <ion-list>
              <ion-item>
                <ion-label>Slide-out side menu</ion-label>
              </ion-item>
              <ion-item>
                <ion-label>Swipe to open/close</ion-label>
              </ion-item>
              <ion-item>
                <ion-label>Multiple menus support</ion-label>
              </ion-item>
              <ion-item>
                <ion-label>Gesture control</ion-label>
              </ion-item>
            </ion-list>
            <ion-button @click="goToMenu" class="ion-margin-top">
              View Menu Example →
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Route Outlet -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>5. RouterView (Route Outlet)</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Usage:</strong></p>
            <div class="code-block">
              &lt;ion-tabs&gt;<br/>
              &nbsp;&nbsp;&lt;ion-tab-bar slot="bottom"&gt;<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;&lt;ion-tab-button tab="tab1"&gt;<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Tab 1<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;&lt;/ion-tab-button&gt;<br/>
              &nbsp;&nbsp;&lt;/ion-tab-bar&gt;<br/>
              &nbsp;&nbsp;&lt;router-view /&gt;<br/>
              &lt;/ion-tabs&gt;
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Navigation Methods -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>6. Navigation Methods</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Programmatic Navigation:</strong></p>
            <div class="code-block">
              // Push to nested route<br/>
              router.push('/tabs/tab1')<br/>
              <br/>
              // With params<br/>
              router.push({<br/>
              &nbsp;&nbsp;name: 'Tab1',<br/>
              &nbsp;&nbsp;params: { id: 123 }<br/>
              })
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToTabs"
        >
          Next: Tabs Navigation →
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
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
  IonItem,
  IonLabel,
  IonButtons,
  IonBackButton,
} from '@ionic/vue';

const router = useRouter();

const goToTabs = () => {
  router.push('/sesi8-tabs/tab1');
};

const goToMenu = () => {
  router.push('/sesi8-menu');
};
</script>

<style scoped>
.code-block {
  background-color: #1e1e1e;
  color: #d4d4d4;
  padding: 12px;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 12px;
  overflow-x: auto;
  margin: 10px 0;
}
</style>
