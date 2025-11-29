<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 10: Layout & Theming</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Advanced Layout Patterns</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Overview -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Layout & Theming</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Learn advanced layout patterns and theming techniques to create 
              responsive, visually appealing applications.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Sticky Header -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Sticky Header Pattern</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              The header at the top of this page is sticky and collapses as you scroll. 
              This is achieved with the <code>collapse="condense"</code> attribute.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Segmented Buttons -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. Segmented Layout</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <div style="display: flex; gap: 10px;">
              <ion-button
                :fill="activeTab === 'grid' ? 'solid' : 'outline'"
                @click="activeTab = 'grid'"
              >
                Grid
              </ion-button>
              <ion-button
                :fill="activeTab === 'list' ? 'solid' : 'outline'"
                @click="activeTab = 'list'"
              >
                List
              </ion-button>
            </div>
            <div v-if="activeTab === 'grid'" class="ion-margin-top">
              <ion-grid>
                <ion-row>
                  <ion-col size="6">
                    <div class="layout-box">Item 1</div>
                  </ion-col>
                  <ion-col size="6">
                    <div class="layout-box">Item 2</div>
                  </ion-col>
                </ion-row>
              </ion-grid>
            </div>
            <div v-else class="ion-margin-top">
              <ion-list>
                <ion-item>Item 1</ion-item>
                <ion-item>Item 2</ion-item>
              </ion-list>
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Card Layouts -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. Card Grid Layout</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-grid>
              <ion-row>
                <ion-col size="12" sizeMd="6" sizeLg="4">
                  <div class="card-item">
                    <div class="card-icon">📱</div>
                    <p>Mobile</p>
                  </div>
                </ion-col>
                <ion-col size="12" sizeMd="6" sizeLg="4">
                  <div class="card-item">
                    <div class="card-icon">💻</div>
                    <p>Desktop</p>
                  </div>
                </ion-col>
                <ion-col size="12" sizeMd="6" sizeLg="4">
                  <div class="card-item">
                    <div class="card-icon">⌚</div>
                    <p>Tablet</p>
                  </div>
                </ion-col>
              </ion-row>
            </ion-grid>
          </ion-card-content>
        </ion-card>

        <!-- Spacing & Alignment -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. Spacing & Alignment</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Margin Bottom:</strong></p>
            <div class="ion-margin-bottom" style="background-color: #f0f0f0; padding: 10px;">
              Element with margin-bottom
            </div>
            
            <p class="ion-margin-top"><strong>Padding:</strong></p>
            <div class="ion-padding" style="background-color: #f0f0f0;">
              Element with padding
            </div>
            
            <p class="ion-margin-top"><strong>Flex Center:</strong></p>
            <div class="ion-display-flex ion-justify-content-center ion-align-items-center" style="height: 80px; background-color: #f0f0f0;">
              Centered Content
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToTheming"
        >
          Next: Theming →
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
  IonGrid,
  IonRow,
  IonCol,
  IonList,
  IonItem,
  IonButtons,
  IonBackButton,
} from '@ionic/vue';

const router = useRouter();
const activeTab = ref('grid');

const goToTheming = () => {
  router.push('/sesi10-theming');
};
</script>

<style scoped>
.layout-box {
  background-color: #3880ff;
  color: white;
  padding: 20px;
  border-radius: 4px;
  text-align: center;
  font-weight: bold;
}

.card-item {
  background-color: #f5f5f5;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  border: 1px solid #ddd;
}

.card-icon {
  font-size: 40px;
  margin-bottom: 10px;
}
</style>
