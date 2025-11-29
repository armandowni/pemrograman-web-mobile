<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 10: Theming</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">CSS Variables & Theming</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Overview -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Theming with CSS Variables</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              Ionic uses CSS custom properties (variables) for theming. 
              You can customize colors, spacing, and other properties globally or per component.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Color Variables -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Color Variables</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Available Colors:</strong></p>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;">
              <div class="color-box" style="background-color: var(--ion-color-primary);">Primary</div>
              <div class="color-box" style="background-color: var(--ion-color-secondary);">Secondary</div>
              <div class="color-box" style="background-color: var(--ion-color-tertiary);">Tertiary</div>
              <div class="color-box" style="background-color: var(--ion-color-success);">Success</div>
              <div class="color-box" style="background-color: var(--ion-color-warning);">Warning</div>
              <div class="color-box" style="background-color: var(--ion-color-danger);">Danger</div>
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Dark Mode -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. Dark Mode</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-toggle
              v-model="darkMode"
              label-placement="start"
            >
              Enable Dark Mode
            </ion-toggle>
            <p class="ion-margin-top">
              <small>Dark mode is controlled via CSS media query or manual toggle</small>
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Custom Variables -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. Custom CSS Variables</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Define in global.css:</strong></p>
            <div class="code-block">
              :root {<br/>
              &nbsp;&nbsp;--my-primary: #3880ff;<br/>
              &nbsp;&nbsp;--my-spacing: 16px;<br/>
              &nbsp;&nbsp;--my-border-radius: 8px;<br/>
              }
            </div>
            <p class="ion-margin-top"><strong>Usage in components:</strong></p>
            <div class="code-block">
              .my-element {<br/>
              &nbsp;&nbsp;background: var(--my-primary);<br/>
              &nbsp;&nbsp;padding: var(--my-spacing);<br/>
              &nbsp;&nbsp;border-radius: var(--my-border-radius);<br/>
              }
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Responsive Design -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. Responsive Breakpoints</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Ionic Breakpoints:</strong></p>
            <ion-list>
              <ion-item>
                <ion-label>
                  <strong>xs</strong><br/>
                  <small>&lt; 576px (mobile)</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>sm</strong><br/>
                  <small>≥ 576px (small tablet)</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>md</strong><br/>
                  <small>≥ 768px (tablet)</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>lg</strong><br/>
                  <small>≥ 992px (desktop)</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>xl</strong><br/>
                  <small>≥ 1200px (large desktop)</small>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <!-- Platform-Specific Styling -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>5. Platform-Specific Styling</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>CSS Classes:</strong></p>
            <div class="code-block">
              .ios { /* iOS-specific styles */ }<br/>
              .md { /* Material Design styles */ }<br/>
              .wp { /* Windows Phone styles */ }
            </div>
            <p class="ion-margin-top"><strong>In Vue:</strong></p>
            <div class="code-block">
              &lt;div class="ios:p-4 md:p-2"&gt;<br/>
              &nbsp;&nbsp;Platform-specific padding<br/>
              &lt;/div&gt;
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToResponsive"
        >
          Next: Responsive Design →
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
  IonToggle,
  IonList,
  IonItem,
  IonLabel,
  IonButtons,
  IonBackButton,
} from '@ionic/vue';

const router = useRouter();
const darkMode = ref(false);

const goToResponsive = () => {
  router.push('/sesi10-responsive');
};
</script>

<style scoped>
.color-box {
  padding: 20px;
  border-radius: 4px;
  color: white;
  font-weight: bold;
  text-align: center;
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
</style>
