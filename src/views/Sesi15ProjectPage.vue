<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-back-button default-href="/sesi15-integration"></ion-back-button>
        <ion-title>Sample Project</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">🚀 Sample Project</ion-title>
        </ion-toolbar>
      </ion-header>

      <div class="ion-padding">
        <!-- Overview -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Sample Todo Application</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p>
              A complete Todo application demonstrating all concepts learned:
              Vue 3, Ionic, API integration, PWA, and deployment.
            </p>
          </ion-card-content>
        </ion-card>

        <!-- Project Structure -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Project Structure</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <pre><code>{{ projectStructure }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Component: Todo List -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Component: Todo List</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>TodoListPage.vue:</strong></p>
            <pre><code>{{ todoListComponent }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Service: Todo API -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Service: Todo API</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>services/todoService.ts:</strong></p>
            <pre><code>{{ todoService }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Store: Todo State -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Store: Todo State</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>stores/todoStore.ts (Pinia):</strong></p>
            <pre><code>{{ todoStore }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Backend: Todo API -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Backend: Todo API</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>server.js (Express):</strong></p>
            <pre><code>{{ backendCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Development Workflow -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Development Workflow</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ol>
              <li>Start backend: <code>npm run server</code></li>
              <li>Start frontend: <code>npm run dev</code></li>
              <li>Open http://localhost:5173</li>
              <li>Test features locally</li>
              <li>Run tests: <code>npm run test</code></li>
              <li>Build: <code>npm run build</code></li>
              <li>Deploy: Push to GitHub, auto-deploy via CI/CD</li>
            </ol>
          </ion-card-content>
        </ion-card>

        <!-- Testing -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Testing Strategy</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <p><strong>Unit Tests (Vitest):</strong></p>
            <pre><code>{{ testingCode }}</code></pre>
          </ion-card-content>
        </ion-card>

        <!-- Key Learnings -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Key Learnings Summary</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ul>
              <li><strong>Vue 3 Composition API:</strong> Modern reactive programming</li>
              <li><strong>Ionic Framework:</strong> Cross-platform mobile UI</li>
              <li><strong>Vue Router:</strong> Client-side routing and navigation</li>
              <li><strong>State Management:</strong> Pinia for global state</li>
              <li><strong>API Integration:</strong> REST API communication</li>
              <li><strong>Error Handling:</strong> Graceful error management</li>
              <li><strong>PWA:</strong> Offline-first progressive web apps</li>
              <li><strong>Deployment:</strong> Production builds and hosting</li>
              <li><strong>Performance:</strong> Optimization techniques</li>
              <li><strong>Testing:</strong> Unit and integration testing</li>
            </ul>
          </ion-card-content>
        </ion-card>

        <!-- Next Steps -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Next Steps</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ol>
              <li>Build your own project using these patterns</li>
              <li>Explore advanced Vue 3 features</li>
              <li>Learn TypeScript for type safety</li>
              <li>Study design patterns and architecture</li>
              <li>Contribute to open-source projects</li>
              <li>Deploy to production and monitor</li>
              <li>Optimize performance based on metrics</li>
              <li>Keep learning and stay updated</li>
            </ol>
          </ion-card-content>
        </ion-card>

        <!-- Resources -->
        <ion-card>
          <ion-card-header>
            <ion-card-title>Additional Resources</ion-card-title>
          </ion-card-header>
          <ion-card-content>
            <ion-button
              expand="block"
              fill="outline"
              href="https://vuejs.org/"
              target="_blank"
              class="ion-margin-bottom"
            >
              Vue.js Official Docs
            </ion-button>
            <ion-button
              expand="block"
              fill="outline"
              href="https://ionicframework.com/"
              target="_blank"
              class="ion-margin-bottom"
            >
              Ionic Framework Docs
            </ion-button>
            <ion-button
              expand="block"
              fill="outline"
              href="https://router.vuejs.org/"
              target="_blank"
              class="ion-margin-bottom"
            >
              Vue Router Docs
            </ion-button>
            <ion-button
              expand="block"
              fill="outline"
              href="https://pinia.vuejs.org/"
              target="_blank"
            >
              Pinia State Management
            </ion-button>
          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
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
  IonBackButton,
  IonButton,
} from '@ionic/vue';

const projectStructure = `todo-app/
├── src/
│   ├── components/
│   │   ├── TodoForm.vue
│   │   └── TodoItem.vue
│   ├── views/
│   │   └── TodoListPage.vue
│   ├── services/
│   │   └── todoService.ts
│   ├── stores/
│   │   └── todoStore.ts
│   ├── router/
│   │   └── index.ts
│   └── App.vue
├── server/
│   ├── routes/
│   │   └── todos.js
│   ├── models/
│   │   └── Todo.js
│   └── server.js
├── tests/
│   ├── unit/
│   └── integration/
├── package.json
└── vite.config.ts`;

const todoListComponent = `<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>My Todos</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <div class="ion-padding">
        <TodoForm @add="addTodo" />
        <ion-list v-if="todos.length > 0">
          <TodoItem
            v-for="todo in todos"
            :key="todo.id"
            :todo="todo"
            @toggle="toggleTodo"
            @delete="deleteTodo"
          />
        </ion-list>
        <ion-text v-else color="medium">
          <p>No todos yet!</p>
        </ion-text>
      </div>
    </ion-content>
  </ion-page>
</template>`;

const todoService = `import api from './api';

export const todoService = {
  async getTodos() {
    const response = await api.get('/todos');
    return response.data;
  },

  async createTodo(title: string) {
    const response = await api.post('/todos', { title });
    return response.data;
  },

  async updateTodo(id: number, data: any) {
    const response = await api.put(\`/todos/\${id}\`, data);
    return response.data;
  },

  async deleteTodo(id: number) {
    await api.delete(\`/todos/\${id}\`);
  },

  async toggleTodo(id: number) {
    const response = await api.patch(\`/todos/\${id}/toggle\`);
    return response.data;
  }
};`;

const todoStore = `import { defineStore } from 'pinia';
import { ref } from 'vue';
import { todoService } from '@/services/todoService';

export const useTodoStore = defineStore('todo', () => {
  const todos = ref([]);
  const loading = ref(false);
  const error = ref('');

  const fetchTodos = async () => {
    loading.value = true;
    try {
      todos.value = await todoService.getTodos();
    } catch (err: any) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  const addTodo = async (title: string) => {
    try {
      const newTodo = await todoService.createTodo(title);
      todos.value.push(newTodo);
    } catch (err: any) {
      error.value = err.message;
    }
  };

  const toggleTodo = async (id: number) => {
    try {
      const updated = await todoService.toggleTodo(id);
      const index = todos.value.findIndex(t => t.id === id);
      if (index > -1) {
        todos.value[index] = updated;
      }
    } catch (err: any) {
      error.value = err.message;
    }
  };

  const deleteTodo = async (id: number) => {
    try {
      await todoService.deleteTodo(id);
      todos.value = todos.value.filter(t => t.id !== id);
    } catch (err: any) {
      error.value = err.message;
    }
  };

  return { todos, loading, error, fetchTodos, addTodo, toggleTodo, deleteTodo };
});`;

const backendCode = `const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let todos = [
  { id: 1, title: 'Learn Vue', completed: false },
  { id: 2, title: 'Learn Ionic', completed: false }
];

// GET all todos
app.get('/api/todos', (req, res) => {
  res.json(todos);
});

// POST create todo
app.post('/api/todos', (req, res) => {
  const todo = {
    id: Math.max(...todos.map(t => t.id), 0) + 1,
    title: req.body.title,
    completed: false
  };
  todos.push(todo);
  res.status(201).json(todo);
});

// PATCH toggle todo
app.patch('/api/todos/:id/toggle', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).json({ error: 'Not found' });
  
  todo.completed = !todo.completed;
  res.json(todo);
});

// DELETE todo
app.delete('/api/todos/:id', (req, res) => {
  todos = todos.filter(t => t.id !== parseInt(req.params.id));
  res.json({ success: true });
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});`;

const testingCode = `import { describe, it, expect, beforeEach } from 'vitest';
import { useTodoStore } from '@/stores/todoStore';

describe('Todo Store', () => {
  let store;

  beforeEach(() => {
    store = useTodoStore();
  });

  it('should add a todo', async () => {
    await store.addTodo('Test todo');
    expect(store.todos.length).toBe(1);
    expect(store.todos[0].title).toBe('Test todo');
  });

  it('should toggle todo completion', async () => {
    await store.addTodo('Test');
    const todo = store.todos[0];
    await store.toggleTodo(todo.id);
    expect(todo.completed).toBe(true);
  });

  it('should delete a todo', async () => {
    await store.addTodo('Test');
    const todo = store.todos[0];
    await store.deleteTodo(todo.id);
    expect(store.todos.length).toBe(0);
  });
});`;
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

ol, ul {
  padding-left: 1.5rem;
}

li {
  margin-bottom: 0.5rem;
}
</style>
