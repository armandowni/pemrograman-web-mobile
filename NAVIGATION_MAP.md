# Navigation Map - Ionic Vue Study

## Route Structure

```
/
├── /home (HomePage.vue)
│   └── [Session Hub - Links to all sessions]
│
├── /sesi3-basics (Sesi3BasicsPage.vue)
│   ├── Data Binding & Interpolation
│   ├── Conditional Rendering (v-if, v-show)
│   ├── List Rendering (v-for)
│   ├── Event Handling (v-on / @)
│   ├── Attribute Binding (v-bind / :)
│   ├── Class Binding
│   └── → Next: /sesi3-computed
│
├── /sesi3-computed (Sesi3ComputedPage.vue)
│   ├── Computed Properties (read-only)
│   ├── Computed with Getter & Setter
│   ├── Watchers (shallow)
│   ├── Deep Watch (nested objects)
│   └── → Back: /home
│
├── /sesi4-router (Sesi4RouterPage.vue)
│   ├── Router Overview
│   ├── Navigation Examples
│   ├── Current Route Info
│   ├── → 1. Basic Routing: /sesi4-basic
│   ├── → 2. Route Parameters: /sesi4-params/123
│   ├── → 3. Query Strings: /sesi4-query?name=Vue&version=3
│   └── → 4. Lazy Loading: /sesi4-lazy
│
├── /sesi4-basic (Sesi4BasicPage.vue)
│   ├── Navigation Methods
│   │   ├── router.push() - Add to History
│   │   ├── router.replace() - Replace History
│   │   └── router.back() - Go Back
│   ├── Code Examples
│   └── → Back: /sesi4-router
│
├── /sesi4-params/:id (Sesi4ParamsPage.vue)
│   ├── Dynamic Route Parameters
│   ├── Current Parameter Display
│   ├── Try Different Parameters (input field)
│   ├── Quick Navigation (User 1, 2, 3)
│   ├── Code Examples
│   └── → Back: /sesi4-router
│
├── /sesi4-query (Sesi4QueryPage.vue)
│   ├── Query String Parameters
│   ├── Current Query Parameters Display
│   ├── Build Query String (form)
│   ├── Quick Examples
│   │   ├── Search Vue (sorted by name)
│   │   ├── Pagination (page 1, limit 10)
│   │   └── Filter (active, published)
│   ├── Code Examples
│   └── → Back: /sesi4-router
│
└── /sesi4-lazy (Sesi4LazyPage.vue)
    ├── Lazy Loading Routes
    ├── Benefits of Lazy Loading
    ├── Implementation Methods
    │   ├── Dynamic Import
    │   ├── defineAsyncComponent()
    │   └── Webpack Magic Comments
    ├── Performance Tips
    └── → Back: /sesi4-router
```

## Navigation Flow Diagram

```
START
  ↓
/home (HomePage.vue)
  ├─→ [Sesi 3 Button] → /sesi3-basics
  │     ├─→ [Next Button] → /sesi3-computed
  │     │     └─→ [Back Button] → /home
  │     └─→ [Back Button] → /home
  │
  └─→ [Sesi 4 Button] → /sesi4-router
        ├─→ [1. Basic Routing] → /sesi4-basic
        │     ├─→ [router.push()] → /sesi4-params/456
        │     ├─→ [router.replace()] → /sesi4-query?demo=true
        │     ├─→ [router.back()] → /sesi4-router
        │     └─→ [Back Button] → /sesi4-router
        │
        ├─→ [2. Route Parameters] → /sesi4-params/123
        │     ├─→ [Navigate with ID] → /sesi4-params/{inputId}
        │     ├─→ [User 1] → /sesi4-params/1
        │     ├─→ [User 2] → /sesi4-params/2
        │     ├─→ [User 3] → /sesi4-params/3
        │     └─→ [Back Button] → /sesi4-router
        │
        ├─→ [3. Query Strings] → /sesi4-query?name=Vue&version=3
        │     ├─→ [Navigate with Query] → /sesi4-query?{params}
        │     ├─→ [Search Vue] → /sesi4-query?search=vue&sort=name
        │     ├─→ [Pagination] → /sesi4-query?page=1&limit=10
        │     ├─→ [Filter] → /sesi4-query?filter=active&status=published
        │     └─→ [Back Button] → /sesi4-router
        │
        └─→ [4. Lazy Loading] → /sesi4-lazy
              └─→ [Back Button] → /sesi4-router
```

## URL Examples

### Sesi 3: Vue Fundamentals
```
http://localhost:5173/home
http://localhost:5173/sesi3-basics
http://localhost:5173/sesi3-computed
```

### Sesi 4: Vue Router
```
http://localhost:5173/sesi4-router
http://localhost:5173/sesi4-basic
http://localhost:5173/sesi4-params/123
http://localhost:5173/sesi4-params/456
http://localhost:5173/sesi4-params/1
http://localhost:5173/sesi4-query
http://localhost:5173/sesi4-query?name=John&age=30&city=NYC
http://localhost:5173/sesi4-query?search=vue&sort=name
http://localhost:5173/sesi4-query?page=1&limit=10
http://localhost:5173/sesi4-query?filter=active&status=published
http://localhost:5173/sesi4-lazy
```

## Route Parameters & Query Strings

### Dynamic Parameters
```
/sesi4-params/:id

Examples:
- /sesi4-params/1
- /sesi4-params/123
- /sesi4-params/user-456

Access in component:
route.params.id  // "1", "123", "user-456"
```

### Query Strings
```
/sesi4-query?key1=value1&key2=value2

Examples:
- /sesi4-query?name=John&age=30
- /sesi4-query?search=vue&sort=name
- /sesi4-query?page=1&limit=10

Access in component:
route.query.name    // "John"
route.query.age     // "30"
route.query.search  // "vue"
route.query.sort    // "name"
```

## Navigation Methods

### From HomePage
```typescript
// Sesi 3
router.push('/sesi3-basics');

// Sesi 4
router.push('/sesi4-router');
```

### From Sesi3BasicsPage
```typescript
// Next page
router.push('/sesi3-computed');

// Back to home
router.push('/home');
```

### From Sesi4RouterPage
```typescript
// Basic routing
router.push('/sesi4-basic');

// Route parameters
router.push('/sesi4-params/123');

// Query strings
router.push('/sesi4-query?name=Vue&version=3');

// Lazy loading
router.push('/sesi4-lazy');
```

### From Sesi4BasicPage
```typescript
// Using router.push()
router.push('/sesi4-params/456');

// Using router.replace()
router.replace('/sesi4-query?demo=true');

// Using router.back()
router.back();
```

### From Sesi4ParamsPage
```typescript
// Navigate with parameter
router.push(`/sesi4-params/${inputId}`);

// Quick navigation
router.push('/sesi4-params/1');
router.push('/sesi4-params/2');
router.push('/sesi4-params/3');
```

### From Sesi4QueryPage
```typescript
// Navigate with query object
router.push({
  path: '/sesi4-query',
  query: { name: 'John', age: '30', city: 'NYC' }
});

// Navigate with query string
router.push('/sesi4-query?search=vue&sort=name');
```

## Component Hierarchy

```
App.vue
└── <router-outlet />
    ├── HomePage.vue
    │   ├── IonPage
    │   ├── IonHeader
    │   ├── IonContent
    │   └── IonCard (multiple)
    │
    ├── Sesi3BasicsPage.vue
    │   ├── IonPage
    │   ├── IonHeader
    │   ├── IonContent
    │   └── IonCard (6 sections)
    │
    ├── Sesi3ComputedPage.vue
    │   ├── IonPage
    │   ├── IonHeader
    │   ├── IonContent
    │   └── IonCard (4 sections)
    │
    ├── Sesi4RouterPage.vue
    │   ├── IonPage
    │   ├── IonHeader
    │   ├── IonContent
    │   └── IonCard (3 sections)
    │
    ├── Sesi4BasicPage.vue
    │   ├── IonPage
    │   ├── IonHeader
    │   ├── IonContent
    │   └── IonCard (3 sections)
    │
    ├── Sesi4ParamsPage.vue
    │   ├── IonPage
    │   ├── IonHeader
    │   ├── IonContent
    │   └── IonCard (4 sections)
    │
    ├── Sesi4QueryPage.vue
    │   ├── IonPage
    │   ├── IonHeader
    │   ├── IonContent
    │   └── IonCard (5 sections)
    │
    └── Sesi4LazyPage.vue
        ├── IonPage
        ├── IonHeader
        ├── IonContent
        └── IonCard (4 sections)
```

## Key Navigation Patterns

### Pattern 1: Sequential Navigation
```
Home → Sesi3Basics → Sesi3Computed → Home
```

### Pattern 2: Hub Navigation
```
Home → Sesi4Router → [Choose topic] → Sesi4BasicPage
                                    → Sesi4ParamsPage
                                    → Sesi4QueryPage
                                    → Sesi4LazyPage
```

### Pattern 3: Dynamic Navigation
```
Sesi4ParamsPage → /sesi4-params/1
                → /sesi4-params/2
                → /sesi4-params/123
                → /sesi4-params/{any-id}
```

### Pattern 4: Query-based Navigation
```
Sesi4QueryPage → /sesi4-query?search=vue&sort=name
              → /sesi4-query?page=1&limit=10
              → /sesi4-query?filter=active&status=published
              → /sesi4-query?{custom-params}
```

## Back Button Behavior

All pages have a back button that uses `IonBackButton`:
```vue
<ion-buttons slot="start">
  <ion-back-button default-href="/home"></ion-back-button>
</ion-buttons>
```

This provides native-like back navigation:
- From Sesi3Basics → Home
- From Sesi3Computed → Sesi3Basics
- From Sesi4* pages → Sesi4Router
- From Sesi4Router → Home

## Breadcrumb Navigation

```
Home
├── Sesi 3: Vue Fundamentals
│   ├── Basics (data binding, directives)
│   └── Computed (computed properties, watchers)
│
└── Sesi 4: Vue Router ⭐
    ├── Overview (router concepts)
    ├── Basic (push, replace, back)
    ├── Parameters (dynamic :id)
    ├── Query (query strings)
    └── Lazy (code splitting)
```

---

**Use this map to navigate through the learning path!**
