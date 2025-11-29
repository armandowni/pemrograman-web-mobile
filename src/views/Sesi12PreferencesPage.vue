<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/sesi12-native"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 12: Preferences API</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Preferences API Examples</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Overview -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Preferences API</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              The Preferences API provides a simple key-value storage system for 
              persisting application data on the device.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Set Preference -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Set Preference</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Store a value with a key.</p>
            <ion-input
              v-model="prefKey"
              label="Key"
              placeholder="Enter key"
            ></ion-input>
            <ion-input
              v-model="prefValue"
              label="Value"
              placeholder="Enter value"
              class="ion-margin-top"
            ></ion-input>
            <ion-button @click="setPreference" class="ion-margin-top">
              💾 Save Preference
            </ion-button>
            <p class="ion-margin-top" v-if="setMessage">
              <small>{{ setMessage }}</small>
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Get Preference -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. Get Preference</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Retrieve a stored value by key.</p>
            <ion-input
              v-model="getKey"
              label="Key"
              placeholder="Enter key to retrieve"
            ></ion-input>
            <ion-button @click="getPreference" class="ion-margin-top">
              🔍 Get Preference
            </ion-button>
            <p class="ion-margin-top" v-if="getValue">
              <strong>Value:</strong> {{ getValue }}
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Remove Preference -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. Remove Preference</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>Delete a stored preference.</p>
            <ion-input
              v-model="removeKey"
              label="Key"
              placeholder="Enter key to remove"
            ></ion-input>
            <ion-button @click="removePreference" color="danger" class="ion-margin-top">
              🗑️ Remove Preference
            </ion-button>
            <p class="ion-margin-top" v-if="removeMessage">
              <small>{{ removeMessage }}</small>
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Common Use Cases -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. Common Use Cases</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-list>
              <ion-item>
                <ion-label>
                  <strong>User Settings</strong><br/>
                  <small>Theme, language, notifications</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>Authentication</strong><br/>
                  <small>Store tokens, user ID</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>App State</strong><br/>
                  <small>Last viewed page, filters</small>
                </ion-label>
              </ion-item>
              <ion-item>
                <ion-label>
                  <strong>User Preferences</strong><br/>
                  <small>Font size, dark mode</small>
                </ion-label>
              </ion-item>
            </ion-list>
          </ion-card-content>
        </ion-card>

        <!-- Implementation Example -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>5. Implementation Example</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <div class="code-block">
              import { Preferences } from '@capacitor/preferences';<br/>
              <br/>
              // Set<br/>
              await Preferences.set({<br/>
              &nbsp;&nbsp;key: 'username',<br/>
              &nbsp;&nbsp;value: 'john_doe'<br/>
              });<br/>
              <br/>
              // Get<br/>
              const { value } = await Preferences.get({ key: 'username' });<br/>
              <br/>
              // Remove<br/>
              await Preferences.remove({ key: 'username' });
            </div>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToSesi13"
        >
          Next: Sesi 13 - Data Access →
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
  IonInput,
  IonList,
  IonItem,
  IonLabel,
  IonButtons,
  IonBackButton,
} from '@ionic/vue';

const router = useRouter();

const prefKey = ref('');
const prefValue = ref('');
const getKey = ref('');
const removeKey = ref('');
const setMessage = ref('');
const getValue = ref('');
const removeMessage = ref('');

const setPreference = async () => {
  if (prefKey.value && prefValue.value) {
    setMessage.value = `✓ Preference saved (Preferences API would be called on real device)`;
    prefKey.value = '';
    prefValue.value = '';
  }
};

const getPreference = async () => {
  if (getKey.value) {
    getValue.value = `Mock value for key: ${getKey.value}`;
  }
};

const removePreference = async () => {
  if (removeKey.value) {
    removeMessage.value = `✓ Preference removed (Preferences API would be called on real device)`;
    removeKey.value = '';
  }
};

const goToSesi13 = () => {
  router.push('/home');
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
