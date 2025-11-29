<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/sesi11-components"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 11: Card Layouts</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Card-Based Layouts</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Basic Card -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Basic Card</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>This is a basic card with header and content.</p>
          </ion-card-content>
        </ion-card>

        <!-- Card with Image -->
        <ion-card>
          <ion-img src="https://via.placeholder.com/400x200?text=Card+Image"></ion-img>
          <ion-card-header>
            <ion-card-title>2. Card with Image</ion-card-title>
            <ion-card-subtitle>Image at the top</ion-card-subtitle>
          </ion-card-header>
          <ion-card-content>
            <p>Cards can include images for visual appeal.</p>
          </ion-card-content>
        </ion-card>

        <!-- Card with Buttons -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. Card with Buttons</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Cards can include action buttons.</p>
          </ion-card-content>
          <ion-button expand="block">Action 1</ion-button>
          <ion-button expand="block" fill="outline">Action 2</ion-button>
        </ion-card>

        <!-- Product Card -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. Product Card</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <div class="product-card">
              <div class="product-image">📦</div>
              <h3>Product Name</h3>
              <p class="price">$29.99</p>
              <p class="description">High-quality product with great features</p>
              <div style="display: flex; gap: 10px; margin-top: 10px;">
                <ion-button expand="block" color="primary">Buy</ion-button>
                <ion-button expand="block" fill="outline">Details</ion-button>
              </div>
            </div>
          </ion-card-content>
        </ion-card>

        <!-- User Profile Card -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>5. User Profile Card</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <div class="profile-card">
              <div class="avatar">👤</div>
              <h2>John Doe</h2>
              <p class="subtitle">@johndoe</p>
              <p class="bio">Full-stack developer passionate about Vue and Ionic</p>
              <div style="display: flex; gap: 10px; margin-top: 15px;">
                <ion-button expand="block" fill="outline">Follow</ion-button>
                <ion-button expand="block" fill="outline">Message</ion-button>
              </div>
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Card Grid -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>6. Card Grid Layout</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-grid>
              <ion-row>
                <ion-col size="12" sizeMd="6">
                  <div class="mini-card">
                    <div class="icon">🎯</div>
                    <p>Feature 1</p>
                  </div>
                </ion-col>
                <ion-col size="12" sizeMd="6">
                  <div class="mini-card">
                    <div class="icon">⚡</div>
                    <p>Feature 2</p>
                  </div>
                </ion-col>
              </ion-row>
              <ion-row>
                <ion-col size="12" sizeMd="6">
                  <div class="mini-card">
                    <div class="icon">🔒</div>
                    <p>Feature 3</p>
                  </div>
                </ion-col>
                <ion-col size="12" sizeMd="6">
                  <div class="mini-card">
                    <div class="icon">🚀</div>
                    <p>Feature 4</p>
                  </div>
                </ion-col>
              </ion-row>
            </ion-grid>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToSesi12"
        >
          Next: Sesi 12 - Native APIs →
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
  IonCardSubtitle,
  IonCardContent,
  IonButton,
  IonGrid,
  IonRow,
  IonCol,
  IonImg,
  IonButtons,
  IonBackButton,
} from '@ionic/vue';

const router = useRouter();

const goToSesi12 = () => {
  router.push('/sesi12-native');
};
</script>

<style scoped>
.product-card {
  text-align: center;
}

.product-image {
  font-size: 60px;
  margin-bottom: 10px;
}

.price {
  font-size: 24px;
  font-weight: bold;
  color: #3880ff;
  margin: 10px 0;
}

.description {
  color: #666;
  font-size: 14px;
}

.profile-card {
  text-align: center;
}

.avatar {
  font-size: 80px;
  margin-bottom: 10px;
}

.profile-card h2 {
  margin: 10px 0 5px;
}

.subtitle {
  color: #999;
  margin-bottom: 10px;
}

.bio {
  color: #666;
  font-size: 14px;
  margin: 10px 0;
}

.mini-card {
  background-color: #f5f5f5;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  border: 1px solid #ddd;
}

.icon {
  font-size: 40px;
  margin-bottom: 10px;
}
</style>
