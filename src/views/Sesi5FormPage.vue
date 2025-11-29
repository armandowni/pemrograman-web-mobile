<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/home"></ion-back-button>
        </ion-buttons>
        <ion-title>Sesi 5: Form & v-model</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Form Binding with v-model</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Text Input v-model -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>1. Text Input v-model</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-input
              v-model="formData.name"
              label="Name"
              placeholder="Enter your name"
            ></ion-input>
            <p class="ion-margin-top">
              <strong>You entered:</strong> {{ formData.name || '(empty)' }}
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Textarea v-model -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>2. Textarea v-model</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-textarea
              v-model="formData.message"
              label="Message"
              placeholder="Enter a message..."
              :rows="4"
            ></ion-textarea>
            <p class="ion-margin-top">
              <strong>Character count:</strong> {{ formData.message.length }}
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Checkbox v-model -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>3. Checkbox v-model</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-checkbox
              v-model="formData.agree"
              label-placement="end"
            >
              I agree to the terms
            </ion-checkbox>
            <p class="ion-margin-top">
              <strong>Agreed:</strong> {{ formData.agree ? 'Yes ✓' : 'No' }}
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Toggle v-model -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>4. Toggle v-model</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-toggle
              v-model="formData.notifications"
              label-placement="start"
            >
              Enable Notifications
            </ion-toggle>
            <p class="ion-margin-top">
              <strong>Notifications:</strong> {{ formData.notifications ? 'Enabled' : 'Disabled' }}
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Select v-model -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>5. Select v-model</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-select
              v-model="formData.country"
              label="Select Country"
              placeholder="Choose a country"
            >
              <ion-select-option value="id">Indonesia</ion-select-option>
              <ion-select-option value="my">Malaysia</ion-select-option>
              <ion-select-option value="sg">Singapore</ion-select-option>
              <ion-select-option value="th">Thailand</ion-select-option>
              <ion-select-option value="ph">Philippines</ion-select-option>
            </ion-select>
            <p class="ion-margin-top">
              <strong>Selected:</strong> {{ formData.country || '(none)' }}
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Radio v-model -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>6. Radio v-model</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-radio-group v-model="formData.gender">
              <ion-item>
                <ion-label>Male</ion-label>
                <ion-radio value="male"></ion-radio>
              </ion-item>
              <ion-item>
                <ion-label>Female</ion-label>
                <ion-radio value="female"></ion-radio>
              </ion-item>
              <ion-item>
                <ion-label>Other</ion-label>
                <ion-radio value="other"></ion-radio>
              </ion-item>
            </ion-radio-group>
            <p class="ion-margin-top">
              <strong>Selected:</strong> {{ formData.gender || '(none)' }}
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Multiple Checkboxes -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>7. Multiple Checkboxes</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-item v-for="skill in skills" :key="skill">
              <ion-checkbox
                :checked="formData.selectedSkills.includes(skill)"
                @ionChange="toggleSkill(skill)"
                label-placement="end"
              >
                {{ skill }}
              </ion-checkbox>
            </ion-item>
            <p class="ion-margin-top">
              <strong>Selected Skills:</strong> {{ formData.selectedSkills.join(', ') || '(none)' }}
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Form Summary -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Form Summary</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <pre>{{ JSON.stringify(formData, null, 2) }}</pre>
            <ion-button @click="resetForm" class="ion-margin-top">
              Reset Form
            </ion-button>
          </ion-card-content>
        </ion-card>

        <!-- Navigation -->
        <ion-button
          expand="block"
          class="ion-margin-top"
          @click="goToSesi6"
        >
          Next: Sesi 6 - Ionic Setup →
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
  IonTextarea,
  IonCheckbox,
  IonToggle,
  IonSelect,
  IonSelectOption,
  IonRadioGroup,
  IonRadio,
  IonItem,
  IonLabel,
  IonButtons,
  IonBackButton,
} from '@ionic/vue';

const router = useRouter();

// Form data
interface FormData {
  name: string;
  message: string;
  agree: boolean;
  notifications: boolean;
  country: string;
  gender: string;
  selectedSkills: string[];
}

const formData = ref<FormData>({
  name: '',
  message: '',
  agree: false,
  notifications: true,
  country: '',
  gender: '',
  selectedSkills: [],
});

const skills = ['Vue', 'React', 'Angular', 'TypeScript', 'Ionic'];

// Methods
const resetForm = () => {
  formData.value = {
    name: '',
    message: '',
    agree: false,
    notifications: true,
    country: '',
    gender: '',
    selectedSkills: [],
  };
};

const toggleSkill = (skill: string) => {
  const index = formData.value.selectedSkills.indexOf(skill);
  if (index > -1) {
    formData.value.selectedSkills.splice(index, 1);
  } else {
    formData.value.selectedSkills.push(skill);
  }
};

const goToSesi6 = () => {
  router.push('/sesi6-setup');
};
</script>

<style scoped>
pre {
  background-color: #f5f5f5;
  padding: 10px;
  border-radius: 4px;
  overflow-x: auto;
  font-size: 12px;
}
</style>
