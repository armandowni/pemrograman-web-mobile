<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 7: Layout & Grid</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Responsive Layout System</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Grid Basics -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Grid Basics</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>2-Column Layout:</strong></p>
            <ion-grid>
              <ion-row>
                <ion-col>
                  <div class="grid-box">Column 1</div>
                </ion-col>
                <ion-col>
                  <div class="grid-box">Column 2</div>
                </ion-col>
              </ion-row>
            </ion-grid>
          </ion-card-content>
        </ion-card>

        <!-- Column Sizes -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. Column Sizes</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Fixed Sizes (1-12):</strong></p>
            <ion-grid>
              <ion-row>
                <ion-col size="4">
                  <div class="grid-box">4/12</div>
                </ion-col>
                <ion-col size="8">
                  <div class="grid-box">8/12</div>
                </ion-col>
              </ion-row>
              <ion-row>
                <ion-col size="3">
                  <div class="grid-box">3</div>
                </ion-col>
                <ion-col size="3">
                  <div class="grid-box">3</div>
                </ion-col>
                <ion-col size="6">
                  <div class="grid-box">6</div>
                </ion-col>
              </ion-row>
            </ion-grid>
          </ion-card-content>
        </ion-card>

        <!-- Responsive Columns -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. Responsive Columns</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Breakpoint-based Sizing:</strong></p>
            <ion-grid>
              <ion-row>
                <ion-col size="12" sizeMd="6" sizeLg="4">
                  <div class="grid-box">Responsive</div>
                </ion-col>
                <ion-col size="12" sizeMd="6" sizeLg="4">
                  <div class="grid-box">Responsive</div>
                </ion-col>
                <ion-col size="12" sizeMd="6" sizeLg="4">
                  <div class="grid-box">Responsive</div>
                </ion-col>
              </ion-row>
            </ion-grid>
            <p class="ion-margin-top"><small>
              • size: mobile (default)<br/>
              • sizeMd: medium screens (≥576px)<br/>
              • sizeLg: large screens (≥992px)<br/>
              • sizeXl: extra large (≥1200px)
            </small></p>
          </ion-card-content>
        </ion-card>

        <!-- Offset & Push/Pull -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. Offset & Push/Pull</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Offset (spacing from left):</strong></p>
            <ion-grid>
              <ion-row>
                <ion-col offset="2" size="8">
                  <div class="grid-box">Offset 2</div>
                </ion-col>
              </ion-row>
            </ion-grid>
            
            <p class="ion-margin-top"><strong>Push/Pull (reorder):</strong></p>
            <ion-grid>
              <ion-row>
                <ion-col size="6" push="6">
                  <div class="grid-box">Push 6</div>
                </ion-col>
                <ion-col size="6" pull="6">
                  <div class="grid-box">Pull 6</div>
                </ion-col>
              </ion-row>
            </ion-grid>
          </ion-card-content>
        </ion-card>

        <!-- Alignment -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>5. Alignment</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Horizontal Alignment:</strong></p>
            <ion-grid>
              <ion-row class="ion-justify-content-start">
                <ion-col size="4">
                  <div class="grid-box">Start</div>
                </ion-col>
              </ion-row>
              <ion-row class="ion-justify-content-center">
                <ion-col size="4">
                  <div class="grid-box">Center</div>
                </ion-col>
              </ion-row>
              <ion-row class="ion-justify-content-end">
                <ion-col size="4">
                  <div class="grid-box">End</div>
                </ion-col>
              </ion-row>
            </ion-grid>
            
            <p class="ion-margin-top"><strong>Vertical Alignment:</strong></p>
            <ion-grid style="height: 150px;">
              <ion-row class="ion-align-items-start">
                <ion-col><div class="grid-box">Start</div></ion-col>
              </ion-row>
              <ion-row class="ion-align-items-center">
                <ion-col><div class="grid-box">Center</div></ion-col>
              </ion-row>
              <ion-row class="ion-align-items-end">
                <ion-col><div class="grid-box">End</div></ion-col>
              </ion-row>
            </ion-grid>
          </ion-card-content>
        </ion-card>

        <!-- Spacing Utilities -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>6. Spacing Utilities</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Margin Classes:</strong></p>
            <div class="ion-margin">ion-margin</div>
            <div class="ion-margin-top">ion-margin-top</div>
            <div class="ion-margin-bottom">ion-margin-bottom</div>
            
            <p class="ion-margin-top"><strong>Padding Classes:</strong></p>
            <div class="ion-padding" style="background-color: #f0f0f0;">
              ion-padding
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Flexbox Utilities -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>7. Flexbox Utilities</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Display Flex:</strong></p>
            <div class="ion-display-flex ion-justify-content-between" style="background-color: #f0f0f0; padding: 10px;">
              <span>Item 1</span>
              <span>Item 2</span>
              <span>Item 3</span>
            </div>
            
            <p class="ion-margin-top"><strong>Flex Direction:</strong></p>
            <div class="ion-display-flex ion-flex-direction-column" style="background-color: #f0f0f0; padding: 10px;">
              <span>Row 1</span>
              <span>Row 2</span>
              <span>Row 3</span>
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToSesi8"
        >
          Next: Sesi 8 - Ionic Navigation ⭐ →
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
  IonGrid,
  IonRow,
  IonCol,
  IonButtons,
  IonBackButton,
} from '@ionic/vue';

const router = useRouter();

const goToSesi8 = () => {
  router.push('/sesi8-structure');
};
</script>

<style scoped>
.grid-box {
  background-color: #3880ff;
  color: white;
  padding: 20px;
  border-radius: 4px;
  text-align: center;
  font-weight: bold;
}
</style>
