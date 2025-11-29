<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-back-button default-href="/sesi15-integration"></ion-back-button>
        <ion-title>CRUD Operations</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">📝 CRUD Operations</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Overview -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>CRUD Operations Overview</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              CRUD stands for Create, Read, Update, Delete. These are the fundamental operations
              for managing data in any application.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Interactive Demo -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Interactive Demo</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-item class="ion-margin-bottom">
              <ion-label position="floating">Item Name</ion-label>
              <ion-input v-model="newItem.name" type="text"></ion-input>
            </ion-item>
            <ion-item class="ion-margin-bottom">
              <ion-label position="floating">Description</ion-label>
              <ion-input v-model="newItem.description" type="text"></ion-input>
            </ion-item>
            <ion-button
              expand="block"
              @click="addItem"
              class="ion-margin-bottom"
            >
              ➕ Add Item
            </ion-button>

            <ion-list v-if="items.length > 0" class="ion-margin-top">
              <ion-item-sliding v-for="item in items" :key="item.id">
                <ion-item>
                  <ion-label>
                    <h2>{{ item.name }}</h2>
                    <p>{{ item.description }}</p>
                  </ion-label>
                </ion-item>
                <ion-item-options side="end">
                  <ion-item-option color="primary" @click="editItem(item)">
                    Edit
                  </ion-item-option>
                  <ion-item-option color="danger" @click="deleteItem(item.id)">
                    Delete
                  </ion-item-option>
                </ion-item-options>
              </ion-item-sliding>
            </ion-list>

            <ion-text v-else color="medium" class="ion-margin-top">
              <p>No items yet. Add one to get started!</p>
            </ion-text>
          </ion-card-content>
        </ion-card>

        <!-- CREATE Operation -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>CREATE - Add New Data</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Creating a new item:</strong></p>
            <pre><code>{{ createCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- READ Operation -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>READ - Fetch Data</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Reading/Fetching data:</strong></p>
            <pre><code>{{ readCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- UPDATE Operation -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>UPDATE - Modify Data</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Updating existing data:</strong></p>
            <pre><code>{{ updateCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- DELETE Operation -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>DELETE - Remove Data</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Deleting data:</strong></p>
            <pre><code>{{ deleteCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- API Service Pattern -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>API Service Pattern</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Reusable API Service:</strong></p>
            <pre><code>{{ apiServiceCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Best Practices -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Best Practices</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ol>
              <li>Separate API logic into services</li>
              <li>Handle loading states for all operations</li>
              <li>Show error messages to users</li>
              <li>Validate data before sending to server</li>
              <li>Use optimistic updates for better UX</li>
              <li>Implement proper error recovery</li>
              <li>Cache data when appropriate</li>
              <li>Use TypeScript for type safety</li>
            </ol>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonBackButton,
  IonItem,
  IonLabel,
  IonInput,
  IonList,
  IonItemSliding,
  IonItemOption,
  IonItemOptions,
  IonText,
} from '@ionic/vue';

interface Item {
  id: number;
  name: string;
  description: string;
}

const items = ref<Item[]>([]);
const newItem = ref({ name: '', description: '' });
let nextId = 1;

const createCode = `async function createItem(data: any) {
  try {
    const response = await fetch('/api/items', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      throw new Error('Failed to create item');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Create error:', error);
    throw error;
  }
}`;

const readCode = `async function getItems() {
  try {
    const response = await fetch('/api/items');
    
    if (!response.ok) {
      throw new Error('Failed to fetch items');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Read error:', error);
    throw error;
  }
}

async function getItemById(id: number) {
  try {
    const response = await fetch(\`/api/items/\${id}\`);
    
    if (!response.ok) {
      throw new Error('Item not found');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Read error:', error);
    throw error;
  }
}`;

const updateCode = `async function updateItem(id: number, data: any) {
  try {
    const response = await fetch(\`/api/items/\${id}\`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      throw new Error('Failed to update item');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Update error:', error);
    throw error;
  }
}`;

const deleteCode = `async function deleteItem(id: number) {
  try {
    const response = await fetch(\`/api/items/\${id}\`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error('Failed to delete item');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Delete error:', error);
    throw error;
  }
}`;

const apiServiceCode = `// services/apiService.ts
class ApiService {
  private baseUrl = '/api';
  
  async request(endpoint: string, options: any = {}) {
    const url = \`\${this.baseUrl}\${endpoint}\`;
    
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });
      
      if (!response.ok) {
        throw new Error(\`HTTP \${response.status}\`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API error:', error);
      throw error;
    }
  }
  
  get(endpoint: string) {
    return this.request(endpoint);
  }
  
  post(endpoint: string, data: any) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }
  
  put(endpoint: string, data: any) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }
  
  delete(endpoint: string) {
    return this.request(endpoint, {
      method: 'DELETE',
    });
  }
}

export default new ApiService();`;

const addItem = () => {
  if (newItem.value.name.trim()) {
    items.value.push({
      id: nextId++,
      name: newItem.value.name,
      description: newItem.value.description,
    });
    newItem.value = { name: '', description: '' };
  }
};

const editItem = (item: Item) => {
  newItem.value = { ...item };
  deleteItem(item.id);
};

const deleteItem = (id: number) => {
  items.value = items.value.filter(item => item.id !== id);
};
</script>

<style scoped>
pre {
  background-color: #f5f5f5;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  font-size: 0.85rem;
}

code {
  font-family: 'Courier New', monospace;
}

ol {
  padding-left: 1.5rem;
}

li {
  margin-bottom: 0.5rem;
}
</style>
