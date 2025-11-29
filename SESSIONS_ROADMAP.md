# Sesi 3–15: Ionic + Vue Learning Roadmap

## Project Structure
- **Framework**: Vue 3.3 + Ionic 8 + Vue Router 4.2
- **Build Tool**: Vite
- **Language**: TypeScript
- **Mobile**: Capacitor 7.4.4

---

## Session Breakdown

### **Sesi 3: VueJS Fundamentals**
**Topics**: Directives, data binding, computed properties, methods, lifecycle hooks
- **New Routes**: `/sesi3-basics`
- **Components to Create**:
  - `Sesi3BasicsPage.vue` – demo v-if, v-for, v-bind, v-on
  - `Sesi3ComputedPage.vue` – computed properties & watchers
- **Key Files to Update**:
  - `src/router/index.ts` – add Sesi 3 routes
  - `src/views/` – create new view components
- **Vue Router**: Basic route navigation (no advanced patterns yet)

---

### **Sesi 4: Vue Router Fundamentals** ⭐ **ROUTER FOCUS**
**Topics**: Route definition, navigation, params, query strings, lazy loading
- **New Routes**: 
  - `/sesi4-router` – overview page
  - `/sesi4-router/basic` – basic routing
  - `/sesi4-router/params/:id` – route params
  - `/sesi4-router/query` – query strings
  - `/sesi4-router/lazy` – lazy-loaded components
- **Components to Create**:
  - `Sesi4RouterPage.vue` – main router lesson
  - `Sesi4BasicPage.vue` – basic navigation demo
  - `Sesi4ParamsPage.vue` – dynamic params example
  - `Sesi4QueryPage.vue` – query string handling
  - `Sesi4LazyPage.vue` – lazy-loaded component
- **Key Concepts**:
  - `useRouter()` and `useRoute()` composables
  - `router.push()`, `router.replace()`, `<router-link>`
  - Dynamic route matching
  - Lazy loading with `defineAsyncComponent()`

---

### **Sesi 5: VueJS Advanced – Event Handling & DOM**
**Topics**: Event modifiers, custom events, DOM manipulation, refs
- **New Routes**: `/sesi5-events`
- **Components to Create**:
  - `Sesi5EventsPage.vue` – event handling demo
  - `Sesi5DomPage.vue` – DOM refs & manipulation
  - `Sesi5FormPage.vue` – form events & v-model
- **Key Concepts**:
  - Event modifiers (`.prevent`, `.stop`, `.once`, etc.)
  - Custom events with `emit()`
  - Template refs (`ref()`)
  - Form binding with `v-model`

---

### **Sesi 6: Ionic Installation & Environment Setup**
**Topics**: Ionic CLI, project structure, Capacitor setup
- **New Routes**: `/sesi6-setup`
- **Components to Create**:
  - `Sesi6SetupPage.vue` – installation checklist & guide
- **Key Concepts**:
  - Ionic CLI commands
  - Capacitor configuration
  - Android/iOS build setup
  - Environment variables

---

### **Sesi 7: Vue & Ionic Integration**
**Topics**: Ionic components in Vue, styling, theming
- **New Routes**: `/sesi7-ionic-components`
- **Components to Create**:
  - `Sesi7ComponentsPage.vue` – overview of Ionic components
  - `Sesi7ButtonsPage.vue` – IonButton, IonFab, etc.
  - `Sesi7LayoutPage.vue` – IonGrid, IonRow, IonCol
- **Key Concepts**:
  - Ionic Vue component API
  - Ionic CSS utilities
  - Responsive layout

---

### **Sesi 8: Ionic Directory Structure & Navigation** ⭐ **ROUTER FOCUS**
**Topics**: Ionic routing patterns, nested routes, tabs, side menu
- **New Routes**:
  - `/sesi8-structure` – overview
  - `/sesi8-tabs` – tab-based navigation (nested routes)
  - `/sesi8-tabs/tab1`, `/sesi8-tabs/tab2`, `/sesi8-tabs/tab3`
  - `/sesi8-menu` – side menu with route links
- **Components to Create**:
  - `Sesi8StructurePage.vue` – directory structure guide
  - `Sesi8TabsPage.vue` – parent component with IonTabs
  - `Sesi8Tab1Page.vue`, `Sesi8Tab2Page.vue`, `Sesi8Tab3Page.vue`
  - `Sesi8MenuPage.vue` – side menu example
- **Key Concepts**:
  - Nested routes with `children`
  - IonTabs with router integration
  - IonMenu for side navigation
  - Route outlet nesting

---

### **Sesi 9: Ionic + Vue Integration (Composition API & Lifecycle)**
**Topics**: Composition API in Ionic, lifecycle hooks, state management
- **New Routes**: `/sesi9-composition`
- **Components to Create**:
  - `Sesi9CompositionPage.vue` – Composition API demo
  - `Sesi9LifecyclePage.vue` – lifecycle hooks in Ionic
  - `Sesi9StateManagementPage.vue` – simple state management
- **Key Concepts**:
  - `<script setup>` syntax
  - `onMounted()`, `onBeforeUnmount()` in Ionic context
  - Reactive state with `ref()` and `reactive()`
  - Composables for reusable logic

---

### **Sesi 10: Ionic Layout, Theme & Components**
**Topics**: Grid system, CSS variables, theming, responsive design
- **New Routes**: `/sesi10-layout`
- **Components to Create**:
  - `Sesi10LayoutPage.vue` – grid & layout demo
  - `Sesi10ThemePage.vue` – CSS variables & theming
  - `Sesi10ResponsivePage.vue` – responsive design patterns
- **Key Concepts**:
  - IonGrid, IonRow, IonCol
  - CSS custom properties (variables)
  - Ionic breakpoints
  - Dark mode configuration

---

### **Sesi 11: Ionic UI Components** ⭐ **ROUTER FOCUS**
**Topics**: Input, Alert, List, Card, Modal, Popover
- **New Routes**:
  - `/sesi11-components` – overview
  - `/sesi11-components/input` – IonInput, IonTextarea
  - `/sesi11-components/list` – IonList, IonItem
  - `/sesi11-components/alert` – IonAlert
  - `/sesi11-components/modal` – IonModal with routing
  - `/sesi11-components/card` – IonCard layouts
- **Components to Create**:
  - `Sesi11ComponentsPage.vue` – main page with links
  - `Sesi11InputPage.vue` – form inputs
  - `Sesi11ListPage.vue` – list examples
  - `Sesi11AlertPage.vue` – alerts & toasts
  - `Sesi11ModalPage.vue` – modal with router integration
  - `Sesi11CardPage.vue` – card layouts
- **Key Concepts**:
  - IonAlert, IonToast, IonLoading
  - IonModal with route params
  - IonList with swipe actions
  - Form validation

---

### **Sesi 12: Android Emulator & Capacitor Native APIs**
**Topics**: Android Studio setup, Capacitor plugins, native APIs
- **New Routes**: `/sesi12-native`
- **Components to Create**:
  - `Sesi12NativePage.vue` – native API overview
  - `Sesi12CameraPage.vue` – Camera plugin demo
  - `Sesi12GeolocationPage.vue` – Geolocation demo
- **Key Concepts**:
  - Capacitor Camera API
  - Capacitor Geolocation API
  - Capacitor Preferences (storage)
  - Error handling for native APIs

---

### **Sesi 13: Data Access & API Integration**
**Topics**: Fetching data, API calls, state management, error handling
- **New Routes**: `/sesi13-data`
- **Components to Create**:
  - `Sesi13DataPage.vue` – data fetching overview
  - `Sesi13FetchPage.vue` – fetch API demo
  - `Sesi13ApiPage.vue` – real API integration (JSONPlaceholder)
  - `Sesi13ListPage.vue` – display fetched data in list
- **Key Concepts**:
  - `fetch()` API
  - Error handling & loading states
  - Async/await patterns
  - Data transformation

---

### **Sesi 14: Native API Plugins (Camera, Geolocation, Preferences)**
**Topics**: Advanced Capacitor plugins, permissions, file handling
- **New Routes**: `/sesi14-plugins`
- **Components to Create**:
  - `Sesi14PluginsPage.vue` – plugins overview
  - `Sesi14CameraPage.vue` – advanced camera usage
  - `Sesi14GeolocationPage.vue` – location tracking
  - `Sesi14PreferencesPage.vue` – local storage with Preferences
  - `Sesi14FilesPage.vue` – file operations
- **Key Concepts**:
  - Camera with multiple photos
  - Real-time geolocation
  - Persistent storage with Preferences
  - Permission handling

---

### **Sesi 15: Integrated Application (Full Stack)**
**Topics**: Full app with backend, deployment, PWA, best practices
- **New Routes**: `/sesi15-integrated`
- **Components to Create**:
  - `Sesi15IntegratedPage.vue` – full app overview
  - `Sesi15TodoPage.vue` – todo app with backend
  - `Sesi15ProfilePage.vue` – user profile with data persistence
  - `Sesi15SettingsPage.vue` – app settings
- **Backend Setup**:
  - Simple Express.js API (optional, can use JSONPlaceholder)
  - CRUD operations
  - Authentication basics
- **Key Concepts**:
  - Full CRUD app
  - Error handling & retry logic
  - Loading & empty states
  - PWA configuration
  - Deployment to Netlify/Vercel

---

## Vue Router Usage Summary

### Sessions with **Explicit Router Focus** ⭐
1. **Sesi 4** – Route params, query strings, lazy loading, navigation
2. **Sesi 8** – Nested routes, tabs, side menu, route outlets
3. **Sesi 11** – Modal routing, dynamic routes, route-based components

### Sessions with **Router Integration** (but not primary focus)
- **Sesi 3, 5, 6, 7, 9, 10, 12, 13, 14, 15** – Each adds new routes to demonstrate concepts

---

## File Structure (After All Sessions)

```
src/
├── router/
│   └── index.ts (updated with all routes)
├── views/
│   ├── HomePage.vue
│   ├── Sesi3BasicsPage.vue
│   ├── Sesi3ComputedPage.vue
│   ├── Sesi4RouterPage.vue
│   ├── Sesi4BasicPage.vue
│   ├── Sesi4ParamsPage.vue
│   ├── Sesi4QueryPage.vue
│   ├── Sesi4LazyPage.vue
│   ├── Sesi5EventsPage.vue
│   ├── Sesi5DomPage.vue
│   ├── Sesi5FormPage.vue
│   ├── Sesi6SetupPage.vue
│   ├── Sesi7ComponentsPage.vue
│   ├── Sesi7ButtonsPage.vue
│   ├── Sesi7LayoutPage.vue
│   ├── Sesi8StructurePage.vue
│   ├── Sesi8TabsPage.vue
│   ├── Sesi8Tab1Page.vue
│   ├── Sesi8Tab2Page.vue
│   ├── Sesi8Tab3Page.vue
│   ├── Sesi8MenuPage.vue
│   ├── Sesi9CompositionPage.vue
│   ├── Sesi9LifecyclePage.vue
│   ├── Sesi9StateManagementPage.vue
│   ├── Sesi10LayoutPage.vue
│   ├── Sesi10ThemePage.vue
│   ├── Sesi10ResponsivePage.vue
│   ├── Sesi11ComponentsPage.vue
│   ├── Sesi11InputPage.vue
│   ├── Sesi11ListPage.vue
│   ├── Sesi11AlertPage.vue
│   ├── Sesi11ModalPage.vue
│   ├── Sesi11CardPage.vue
│   ├── Sesi12NativePage.vue
│   ├── Sesi12CameraPage.vue
│   ├── Sesi12GeolocationPage.vue
│   ├── Sesi13DataPage.vue
│   ├── Sesi13FetchPage.vue
│   ├── Sesi13ApiPage.vue
│   ├── Sesi13ListPage.vue
│   ├── Sesi14PluginsPage.vue
│   ├── Sesi14CameraPage.vue
│   ├── Sesi14GeolocationPage.vue
│   ├── Sesi14PreferencesPage.vue
│   ├── Sesi14FilesPage.vue
│   ├── Sesi15IntegratedPage.vue
│   ├── Sesi15TodoPage.vue
│   ├── Sesi15ProfilePage.vue
│   └── Sesi15SettingsPage.vue
├── components/
│   ├── SessionNav.vue (reusable nav for sessions)
│   ├── CodeExample.vue (display code snippets)
│   └── ... (other shared components)
├── composables/
│   ├── useApi.ts (API fetching logic)
│   ├── useCamera.ts (camera plugin wrapper)
│   └── ... (other composables)
├── services/
│   ├── api.ts (API client)
│   └── storage.ts (preferences wrapper)
└── App.vue
```

---

## Next Steps

1. **Start with Sesi 3** – Create basic Vue fundamentals pages
2. **Move to Sesi 4** – Implement comprehensive router examples
3. **Build incrementally** – Each session adds new routes & components
4. **Test as you go** – Use `npm run dev` to preview each session

---

## Quick Start Commands

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm build

# Run tests
npm run test:unit
npm run test:e2e
```

---

## Resources Referenced

- Vue 3 Guide: https://docs.vuejs.id/v2/guide/index.html
- Vue Router: https://router.vuejs.org/
- Ionic Vue: https://ionicframework.com/docs/vue/overview
- Capacitor: https://capacitorjs.com/docs/getting-started
