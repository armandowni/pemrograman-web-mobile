# Ionic Vue Study - Sesi 3-15 Learning Path

A comprehensive, interactive learning platform for Vue 3 + Ionic 8 + Vue Router, built with TypeScript and Vite.

## 📖 Overview

This project provides hands-on learning materials for 13 sessions (Sesi 3-15) covering:
- **Vue 3 Fundamentals** (data binding, directives, computed properties, watchers)
- **Vue Router** (routing, navigation, parameters, lazy loading)
- **Ionic Components** (UI elements, layouts, theming)
- **Mobile Development** (Capacitor, native APIs)
- **Full-Stack Integration** (API integration, state management, deployment)

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Then open http://localhost:5173 in your browser.

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| **[QUICK_START.md](./QUICK_START.md)** | Quick reference for running sessions and accessing routes |
| **[SESSIONS_ROADMAP.md](./SESSIONS_ROADMAP.md)** | Detailed curriculum guide for all 13 sessions |
| **[CODE_SNIPPETS.md](./CODE_SNIPPETS.md)** | Reusable code patterns and examples |
| **[BUILD_SUMMARY.md](./BUILD_SUMMARY.md)** | What's been built and what's pending |

## 🎯 Sessions

### ✅ Completed

#### **Sesi 3: Vue Fundamentals**
Learn the core concepts of Vue 3:
- Data binding & interpolation
- Directives (v-if, v-for, v-bind, v-on, v-show)
- Event handling
- Computed properties
- Watchers (shallow & deep)

**Access**: http://localhost:5173/sesi3-basics

#### **Sesi 4: Vue Router** ⭐
Master client-side routing:
- Route definition and navigation
- Dynamic route parameters
- Query strings
- Lazy loading & code splitting
- useRouter() and useRoute() composables

**Access**: http://localhost:5173/sesi4-router

### ⏳ Pending (Sesi 5-15)

| Session | Topic | Router Focus |
|---------|-------|--------------|
| 5 | Event Handling & DOM | - |
| 6 | Ionic Setup | - |
| 7 | Vue & Ionic Integration | - |
| 8 | Ionic Navigation | ⭐ Nested routes, tabs, menu |
| 9 | Composition API | - |
| 10 | Layout & Theming | - |
| 11 | UI Components | ⭐ Modal routing, dynamic routes |
| 12 | Native APIs | - |
| 13 | Data Access | - |
| 14 | Plugins | - |
| 15 | Full App Integration | - |

## 🏗️ Project Structure

```
src/
├── router/
│   └── index.ts              # Route definitions
├── views/
│   ├── HomePage.vue          # Session hub
│   ├── Sesi3BasicsPage.vue   # Vue fundamentals
│   ├── Sesi3ComputedPage.vue # Computed & watchers
│   ├── Sesi4RouterPage.vue   # Router overview
│   ├── Sesi4BasicPage.vue    # Basic routing
│   ├── Sesi4ParamsPage.vue   # Route parameters
│   ├── Sesi4QueryPage.vue    # Query strings
│   └── Sesi4LazyPage.vue     # Lazy loading
├── theme/
│   └── variables.css         # Ionic theming
├── App.vue                   # Root component
└── main.ts                   # Entry point

Documentation:
├── README.md                 # This file
├── QUICK_START.md           # Quick reference
├── SESSIONS_ROADMAP.md      # Detailed curriculum
├── CODE_SNIPPETS.md         # Code examples
└── BUILD_SUMMARY.md         # Build status
```

## 🛠️ Technology Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| Vue | 3.3 | UI framework |
| Ionic | 8.0 | Mobile UI components |
| Vue Router | 4.2 | Client-side routing |
| TypeScript | 5.9 | Type safety |
| Vite | 5.0 | Build tool |
| Capacitor | 7.4.4 | Native bridge |

## 📱 Features

### Sesi 3: Vue Fundamentals
- ✅ Interactive data binding demo
- ✅ Conditional rendering examples
- ✅ List rendering with v-for
- ✅ Event handling with modifiers
- ✅ Computed properties with getters/setters
- ✅ Watchers with logging
- ✅ Deep watch for nested objects

### Sesi 4: Vue Router
- ✅ Route definition patterns
- ✅ Navigation methods (push, replace, back)
- ✅ Dynamic route parameters
- ✅ Query string handling
- ✅ Lazy loading concepts
- ✅ Code examples for each pattern
- ✅ Current route information display

## 🎓 Learning Approach

Each session includes:
1. **Conceptual Overview** - What you'll learn
2. **Interactive Examples** - Try it yourself
3. **Code Snippets** - Copy-paste ready code
4. **Navigation** - Move between sessions
5. **Resources** - Links to official docs

## 💻 Commands

```bash
# Development
npm run dev              # Start dev server
npm run lint            # Run ESLint

# Building
npm run build           # Production build
npm run preview         # Preview production build

# Testing
npm run test:unit       # Unit tests with Vitest
npm run test:e2e        # E2E tests with Cypress

# Capacitor
npx cap add ios         # Add iOS platform
npx cap add android     # Add Android platform
npx cap sync            # Sync native code
npx cap open ios        # Open Xcode
npx cap open android    # Open Android Studio
```

## 🔗 Key Composables

```typescript
import { useRouter, useRoute } from 'vue-router';

// Navigation
const router = useRouter();
router.push('/path');
router.replace('/path');
router.back();

// Current route info
const route = useRoute();
route.path;           // Current path
route.params;         // Route parameters
route.query;          // Query parameters
route.fullPath;       // Full URL path
```

## 📖 Vue 3 Composition API

```typescript
import { ref, computed, watch } from 'vue';

// Reactive state
const count = ref(0);

// Computed properties
const doubled = computed(() => count.value * 2);

// Watchers
watch(count, (newVal) => {
  console.log('Count changed:', newVal);
});

// Lifecycle hooks
import { onMounted, onBeforeUnmount } from 'vue';

onMounted(() => {
  console.log('Component mounted');
});

onBeforeUnmount(() => {
  console.log('Component will unmount');
});
```

## 🎨 Ionic Components

```vue
<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>My App</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <ion-card>
        <ion-card-header>
          <ion-card-title>Title</ion-card-title>
        </ion-card-header>
        <ion-card-content>Content</ion-card-content>
      </ion-card>

      <ion-button @click="handleClick">Click me</ion-button>
      <ion-input v-model="text" label="Name"></ion-input>
      <ion-list>
        <ion-item v-for="item in items" :key="item.id">
          <ion-label>{{ item.name }}</ion-label>
        </ion-item>
      </ion-list>
    </ion-content>
  </ion-page>
</template>
```

## 🔍 Debugging

### Vue DevTools
Install the [Vue DevTools](https://devtools.vuejs.org/) browser extension to:
- Inspect component hierarchy
- View reactive state
- Track component events
- Profile performance

### Router Debugging
```typescript
// In router/index.ts
router.afterEach((to, from) => {
  console.log(`Navigated from ${from.path} to ${to.path}`);
});
```

## 📚 External Resources

- **Vue 3 Documentation**: https://docs.vuejs.id/v2/guide/index.html
- **Vue Router Guide**: https://router.vuejs.org/
- **Ionic Vue Docs**: https://ionicframework.com/docs/vue/overview
- **Capacitor Docs**: https://capacitorjs.com/docs/getting-started
- **TypeScript Handbook**: https://www.typescriptlang.org/docs/

## 🐛 Troubleshooting

**Port already in use?**
```bash
npm run dev -- --port 3000
```

**Build errors?**
```bash
rm -rf node_modules dist
npm install
npm run build
```

**TypeScript errors?**
```bash
npm run build  # Runs vue-tsc type checking
```

**Clear cache?**
```bash
rm -rf .vite
npm run dev
```

## 📊 Build Status

```
✓ 225 modules transformed
✓ No TypeScript errors
✓ No ESLint errors
✓ Production build successful
✓ Bundle size: 382.60 kB (gzipped: 98.22 kB)
```

## 🎯 Next Steps

1. **Start with Sesi 3** - Learn Vue fundamentals
2. **Move to Sesi 4** - Master Vue Router
3. **Continue incrementally** - Each session builds on previous knowledge
4. **Build projects** - Apply concepts in real apps
5. **Explore Ionic** - Create mobile apps with Capacitor

## 📝 Notes

- All code uses modern Vue 3 `<script setup>` syntax
- TypeScript is configured throughout for type safety
- Ionic components are properly imported and used
- Routes are organized logically and can be accessed independently
- Each session is self-contained but builds on previous knowledge
- Production build is optimized and ready for deployment

## 🤝 Contributing

To add more sessions:
1. Create new `.vue` files in `src/views/`
2. Add routes to `src/router/index.ts`
3. Update `HomePage.vue` with links
4. Document in `SESSIONS_ROADMAP.md`
5. Add code examples to `CODE_SNIPPETS.md`

## 📄 License

This project is for educational purposes.

---

**Happy Learning! 🚀**

For quick reference, see [QUICK_START.md](./QUICK_START.md)

For detailed curriculum, see [SESSIONS_ROADMAP.md](./SESSIONS_ROADMAP.md)

For code examples, see [CODE_SNIPPETS.md](./CODE_SNIPPETS.md)
