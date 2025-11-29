<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 7: Ionic Components</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Vue & Ionic Integration</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Overview -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Ionic Vue Components</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Ionic provides a comprehensive set of Vue components for building mobile applications. 
              These components are designed for touch interfaces and work seamlessly with Vue 3.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Layout Components -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Layout Components</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>
                  <strong>IonPage</strong><br/>
                  <small>Container for all page content</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>IonHeader / IonFooter</strong><br/>
                  <small>Top and bottom sections</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>IonContent</strong><br/>
                  <small>Scrollable main content area</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>IonToolbar</strong><br/>
                  <small>Header/footer bar with title and buttons</small>
                </ion-label>
              </ion-item>
            </ion-list>
            <ion-button @click="goToButtons" class="ion-margin-top">
              View Buttons & FAB →
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Form Components -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. Form Components</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>
                  <strong>IonInput</strong><br/>
                  <small>Text input with v-model support</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>IonTextarea</strong><br/>
                  <small>Multi-line text input</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>IonSelect</strong><br/>
                  <small>Dropdown selection</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>IonCheckbox / IonRadio</strong><br/>
                  <small>Selection controls</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>IonToggle</strong><br/>
                  <small>On/off switch</small>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <!-- List Components -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. List Components</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>
                  <strong>IonList</strong><br/>
                  <small>Container for list items</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>IonItem</strong><br/>
                  <small>Individual list item</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>IonItemSliding</strong><br/>
                  <small>Item with swipe actions</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>IonItemGroup</strong><br/>
                  <small>Group related items</small>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <!-- Content Components -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. Content Components</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>
                  <strong>IonCard</strong><br/>
                  <small>Container for grouped content</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>IonGrid / IonRow / IonCol</strong><br/>
                  <small>Responsive layout system</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>IonText</strong><br/>
                  <small>Text styling component</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>IonSpinner</strong><br/>
                  <small>Loading indicator</small>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <!-- Overlay Components -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>5. Overlay Components</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>
                  <strong>IonModal</strong><br/>
                  <small>Dialog overlay</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>IonAlert</strong><br/>
                  <small>Alert dialog</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>IonToast</strong><br/>
                  <small>Notification message</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>IonPopover</strong><br/>
                  <small>Floating menu</small>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <!-- Navigation Components -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>6. Navigation Components</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>
                  <strong>IonTabs</strong><br/>
                  <small>Tab-based navigation</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>IonMenu</strong><br/>
                  <small>Side drawer menu</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>IonBackButton</strong><br/>
                  <small>Navigation back button</small>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToButtons"
        >
          Next: Buttons & Layout →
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

const goToButtons = () => {
  router.push('/sesi7-buttons');
};
</script>

<style scoped></style>
