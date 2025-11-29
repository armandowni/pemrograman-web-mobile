<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 10: Responsive Design</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Responsive Design Patterns</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Overview -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Responsive Design</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Design applications that work seamlessly across all device sizes. 
              Use Ionic's responsive utilities and breakpoints.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Mobile-First -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Mobile-First Approach</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Design for mobile first, then enhance for larger screens:</strong></p>
            <ion-grid>
              <ion-row>
                <ion-col size="12" sizeMd="6" sizeLg="4">
                  <div class="responsive-box">
                    <p>Mobile: 12 cols</p>
                    <p>Tablet: 6 cols</p>
                    <p>Desktop: 4 cols</p>
                  </div>
                </ion-col>
                <ion-col size="12" sizeMd="6" sizeLg="4">
                  <div class="responsive-box">Item 2</div>
                </ion-col>
                <ion-col size="12" sizeMd="6" sizeLg="4">
                  <div class="responsive-box">Item 3</div>
                </ion-col>
              </ion-row>
            </ion-grid>
          </ion-card-content>
        </ion-card>

        <!-- Flexible Layouts -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. Flexible Layouts</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Use flex utilities for flexible layouts:</strong></p>
            <div class="ion-display-flex ion-justify-content-between ion-align-items-center" style="background-color: #f0f0f0; padding: 15px; border-radius: 4px;">
              <span>Left</span>
              <span>Center</span>
              <span>Right</span>
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Hide/Show Elements -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. Show/Hide by Breakpoint</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Visible on mobile only:</strong></p>
            <div class="hide-md" style="background-color: #e3f2fd; padding: 10px; border-radius: 4px;">
              📱 This is only visible on mobile
            </div>
            
            <p class="ion-margin-top"><strong>Visible on tablet and up:</strong></p>
            <div class="hide-xs" style="background-color: #f3e5f5; padding: 10px; border-radius: 4px;">
              💻 This is visible on tablet and larger
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Responsive Typography -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. Responsive Typography</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p style="font-size: clamp(14px, 4vw, 24px);">
              This text scales with viewport width using clamp()
            </p>
            <p class="ion-margin-top"><small>
              clamp(min, preferred, max) ensures text is always readable
            </small></p>
          </ion-card-content>
        </ion-card>

        <!-- Media Queries -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>5. Media Queries</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>CSS Media Query Example:</strong></p>
            <div class="code-block">
              @media (max-width: 768px) {<br/>
              &nbsp;&nbsp;.container {<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;flex-direction: column;<br/>
              &nbsp;&nbsp;}<br/>
              }<br/>
              <br/>
              @media (min-width: 768px) {<br/>
              &nbsp;&nbsp;.container {<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;flex-direction: row;<br/>
              &nbsp;&nbsp;}<br/>
              }
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToSesi11"
        >
          Next: Sesi 11 - UI Components ⭐ →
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

const goToSesi11 = () => {
  router.push('/sesi11-components');
};
</script>

<style scoped>
.responsive-box {
  background-color: #3880ff;
  color: white;
  padding: 20px;
  border-radius: 4px;
  text-align: center;
  font-weight: bold;
}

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

@media (max-width: 768px) {
  .hide-md {
    display: block !important;
  }
}

@media (min-width: 768px) {
  .hide-md {
    display: none !important;
  }
}

@media (max-width: 576px) {
  .hide-xs {
    display: none !important;
  }
}

@media (min-width: 576px) {
  .hide-xs {
    display: block !important;
  }
}
</style>
