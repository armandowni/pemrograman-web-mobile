# Quick Start Guide - Ionic Vue Study (Sesi 3-15)

## Installation & Running

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run tests
npm run test:unit
npm run test:e2e
```

## Accessing Sessions

After running `npm run dev`, open your browser and navigate to:

### **Sesi 3: Vue Fundamentals**
- **Home**: http://localhost:5173/home
- **Basics**: http://localhost:5173/sesi3-basics
  - Data binding, v-if, v-for, v-bind, v-on
  - Event handling, class binding
- **Computed**: http://localhost:5173/sesi3-computed
  - Computed properties with getters/setters
  - Watchers and deep watchers

### **Sesi 4: Vue Router** ⭐ ROUTER FOCUS
- **Overview**: http://localhost:5173/sesi4-router
- **Basic Routing**: http://localhost:5173/sesi4-basic
  - router.push(), router.replace(), router.back()
  - Navigation methods
- **Route Parameters**: http://localhost:5173/sesi4-params/123
  - Dynamic route segments
  - Accessing $route.params
- **Query Strings**: http://localhost:5173/sesi4-query
  - Query parameters with ?key=value
  - Accessing $route.query
- **Lazy Loading**: http://localhost:5173/sesi4-lazy
  - Code splitting with dynamic imports
  - Performance optimization

## Project Structure

```
src/
├── router/
│   └── index.ts           # Route definitions
├── views/
│   ├── HomePage.vue       # Session navigation hub
│   ├── Sesi3BasicsPage.vue
│   ├── Sesi3ComputedPage.vue
│   ├── Sesi4RouterPage.vue
│   ├── Sesi4BasicPage.vue
│   ├── Sesi4ParamsPage.vue
│   ├── Sesi4QueryPage.vue
│   └── Sesi4LazyPage.vue
├── App.vue
└── main.ts
```

## Key Concepts Covered

### Sesi 3: Vue Fundamentals
- ✓ Template syntax & interpolation
- ✓ Directives (v-if, v-show, v-for, v-bind, v-on)
- ✓ Computed properties
- ✓ Watchers (shallow & deep)
- ✓ Event handling
- ✓ Form binding with v-model

### Sesi 4: Vue Router
- ✓ Route definition with RouteRecordRaw
- ✓ Navigation with router.push(), replace(), back()
- ✓ Dynamic route parameters (:id)
- ✓ Query strings (?key=value)
- ✓ Lazy loading with dynamic imports
- ✓ useRouter() and useRoute() composables
- ✓ Route matching and redirects

## Technology Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| Vue | 3.3 | UI framework |
| Ionic | 8.0 | Mobile UI components |
| Vue Router | 4.2 | Client-side routing |
| TypeScript | 5.9 | Type safety |
| Vite | 5.0 | Build tool |
| Capacitor | 7.4.4 | Native bridge |

## Useful Commands

```bash
# Development
npm run dev          # Start dev server
npm run lint         # Run ESLint

# Building
npm run build        # Production build
npm run preview      # Preview production build

# Testing
npm run test:unit    # Unit tests with Vitest
npm run test:e2e     # E2E tests with Cypress

# Capacitor
npx cap add ios      # Add iOS platform
npx cap add android  # Add Android platform
npx cap sync         # Sync native code
npx cap open ios     # Open Xcode
npx cap open android # Open Android Studio
```

## Vue Router Composables

```typescript
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();

// Navigation
router.push('/path');
router.push({ path: '/user', query: { id: 1 } });
router.replace('/path');
router.back();

// Current route info
route.path;           // Current path
route.name;           // Route name
route.params;         // Route parameters
route.query;          // Query parameters
route.fullPath;       // Full URL path
```

## Next Sessions (Sesi 5-15)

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

## Resources

- **Vue 3 Docs**: https://docs.vuejs.id/v2/guide/index.html
- **Vue Router**: https://router.vuejs.org/
- **Ionic Vue**: https://ionicframework.com/docs/vue/overview
- **Capacitor**: https://capacitorjs.com/docs/getting-started
- **TypeScript**: https://www.typescriptlang.org/docs/

## Tips

1. **Hot Module Replacement (HMR)**: Changes are reflected instantly during development
2. **DevTools**: Use Vue DevTools browser extension for debugging
3. **TypeScript**: Hover over variables to see type hints
4. **Ionic Components**: Check `@ionic/vue` for available components
5. **Router Debugging**: Use `$route` in templates to inspect current route

## Troubleshooting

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

---

**Happy Learning! 🚀**

For detailed curriculum information, see `SESSIONS_ROADMAP.md`
