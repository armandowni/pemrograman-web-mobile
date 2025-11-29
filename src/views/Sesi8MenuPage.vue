<template>
  <ion-page>
    <ion-menu content-id="main-content" side="start">
      <ion-header>
        <ion-toolbar>
          <ion-title>Menu</ion-title>
        </ion-toolbar>
      </ion-header>
      <ion-content>
        <ion-list>
          <ion-item button @click="navigateTo('/sesi8-menu')">
            <ion-icon slot="start" :icon="home"></ion-icon>
            <ion-label>Home</ion-label>
          </ion-item>
          <ion-item button @click="navigateTo('/sesi8-menu')">
            <ion-icon slot="start" :icon="person"></ion-icon>
            <ion-label>Profile</ion-label>
          </ion-item>
          <ion-item button @click="navigateTo('/sesi8-menu')">
            <ion-icon slot="start" :icon="settings"></ion-icon>
            <ion-label>Settings</ion-label>
          </ion-item>
          <ion-item button @click="navigateTo('/sesi8-menu')">
            <ion-icon slot="start" :icon="help"></ion-icon>
            <ion-label>Help</ion-label>
          </ion-item>
          <ion-item button @click="navigateTo('/home')">
            <ion-icon slot="start" :icon="arrowBack"></ion-icon>
            <ion-label>Back to Home</ion-label>
          </ion-item>
        </ion-list>
      </ion-content>
    </ion-menu>

    <ion-page id="main-content">
      <ion-header :translucent="true">
        <ion-toolbar>
          <ion-buttons slot="start">
            <ion-menu-button></ion-menu-button>
          </ion-buttons>
          <ion-title>Sesi 8: Side Menu</ion-title>
        </ion-toolbar>
      </ion-header>

      <ion-content :fullscreen="true">
        <ion-header collapse="condense">
          <ion-toolbar>
            <ion-title size="large">Side Menu Navigation</ion-title>
          </ion-toolbar>
        </ion-header>

        <div class="ion-padding">
          <ion-card>
            <ion-card-header>
              <ion-card-title>IonMenu Component</ion-card-title>
            </ion-card-header>
            <ion-card-content>
              <p>
                Click the menu button (☰) in the top-left corner to open the side menu.
                This is a common navigation pattern in mobile apps.
              </p>
            </ion-card-content>
          </ion-card>

          <ion-card>
            <ion-card-header>
              <ion-card-title>Menu Features</ion-card-title>
            </ion-card-header>
            <ion-card-content>
              <ion-list>
                <ion-item>
                  <ion-label>
                    <strong>Swipe to Open</strong><br/>
                    <small>Swipe from left edge to open menu</small>
                  </ion-label>
                </ion-item>
                <ion-item>
                  <ion-label>
                    <strong>Menu Button</strong><br/>
                    <small>IonMenuButton in toolbar opens/closes menu</small>
                  </ion-label>
                </ion-item>
                <ion-item>
                  <ion-label>
                    <strong>Multiple Menus</strong><br/>
                    <small>Support left and right side menus</small>
                  </ion-label>
                </ion-item>
                <ion-item>
                  <ion-label>
                    <strong>Persistent State</strong><br/>
                    <small>Menu state persists across navigation</small>
                  </ion-label>
                </ion-item>
              </ion-list>
            </ion-card-content>
          </ion-card>

          <ion-card>
            <ion-card-header>
              <ion-card-title>Menu Configuration</ion-card-title>
            </ion-card-header>
            <ion-card-content>
              <div class="code-block">
                &lt;ion-menu content-id="main"&gt;<br/>
                &nbsp;&nbsp;&lt;ion-header&gt;<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&lt;ion-toolbar&gt;<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;ion-title&gt;Menu&lt;/ion-title&gt;<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&lt;/ion-toolbar&gt;<br/>
                &nbsp;&nbsp;&lt;/ion-header&gt;<br/>
                &nbsp;&nbsp;&lt;ion-content&gt;<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&lt;ion-list&gt;<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;ion-item&gt;...&lt;/ion-item&gt;<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&lt;/ion-list&gt;<br/>
                &nbsp;&nbsp;&lt;/ion-content&gt;<br/>
                &lt;/ion-menu&gt;
              </div>
            </ion-card-content>
          </ion-card>

          <ion-card>
            <ion-card-header>
              <ion-card-title>Menu vs Tabs</ion-card-title>
            </ion-card-header>
            <ion-card-content>
              <p><strong>Use Tabs when:</strong></p>
              <ul>
                <li>You have 2-5 main sections</li>
                <li>All sections are equally important</li>
                <li>Users frequently switch between sections</li>
              </ul>
              <p class="ion-margin-top"><strong>Use Menu when:</strong></p>
              <ul>
                <li>You have many navigation options</li>
                <li>You want to save screen space</li>
                <li>You have a hierarchy of options</li>
              </ul>
            </ion-card-content>
          </ion-card>

          <ion-button
            expand="block"
            class="ion-margin-top"
            @click="goToStructure"
          >
            Back to Structure Overview
          </ion-button>
        </div>
      </ion-content>
    </ion-page>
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
  IonMenu,
  IonMenuButton,
  IonList,
  IonItem,
  IonLabel,
  IonIcon,
  IonButtons,
} from '@ionic/vue';
import { home, person, settings, help, arrowBack } from 'ionicons/icons';

const router = useRouter();

const navigateTo = (path: string) => {
  router.push(path);
};

const goToStructure = () => {
  router.push('/sesi8-structure');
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
