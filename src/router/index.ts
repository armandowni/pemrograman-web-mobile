import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
import HomePage from '../views/HomePage.vue'
import Sesi3BasicsPage from '../views/Sesi3BasicsPage.vue'
import Sesi3ComputedPage from '../views/Sesi3ComputedPage.vue'
import Sesi4RouterPage from '../views/Sesi4RouterPage.vue'
import Sesi4BasicPage from '../views/Sesi4BasicPage.vue'
import Sesi4ParamsPage from '../views/Sesi4ParamsPage.vue'
import Sesi4QueryPage from '../views/Sesi4QueryPage.vue'
import Sesi4LazyPage from '../views/Sesi4LazyPage.vue'
import Sesi5EventsPage from '../views/Sesi5EventsPage.vue'
import Sesi5DomPage from '../views/Sesi5DomPage.vue'
import Sesi5FormPage from '../views/Sesi5FormPage.vue'
import Sesi6SetupPage from '../views/Sesi6SetupPage.vue'
import Sesi7ComponentsPage from '../views/Sesi7ComponentsPage.vue'
import Sesi7ButtonsPage from '../views/Sesi7ButtonsPage.vue'
import Sesi7LayoutPage from '../views/Sesi7LayoutPage.vue'
import Sesi8StructurePage from '../views/Sesi8StructurePage.vue'
import Sesi8TabsPage from '../views/Sesi8TabsPage.vue'
import Sesi8Tab1Page from '../views/Sesi8Tab1Page.vue'
import Sesi8Tab2Page from '../views/Sesi8Tab2Page.vue'
import Sesi8Tab3Page from '../views/Sesi8Tab3Page.vue'
import Sesi8MenuPage from '../views/Sesi8MenuPage.vue'
import Sesi9CompositionPage from '../views/Sesi9CompositionPage.vue'
import Sesi9LifecyclePage from '../views/Sesi9LifecyclePage.vue'
import Sesi9StateManagementPage from '../views/Sesi9StateManagementPage.vue'
import Sesi10LayoutPage from '../views/Sesi10LayoutPage.vue'
import Sesi10ThemingPage from '../views/Sesi10ThemingPage.vue'
import Sesi10ResponsivePage from '../views/Sesi10ResponsivePage.vue'
import Sesi11ComponentsPage from '../views/Sesi11ComponentsPage.vue'
import Sesi11InputPage from '../views/Sesi11InputPage.vue'
import Sesi11ListPage from '../views/Sesi11ListPage.vue'
import Sesi11AlertPage from '../views/Sesi11AlertPage.vue'
import Sesi11ModalPage from '../views/Sesi11ModalPage.vue'
import Sesi11CardPage from '../views/Sesi11CardPage.vue'
import Sesi12NativePage from '../views/Sesi12NativePage.vue'
import Sesi12CameraPage from '../views/Sesi12CameraPage.vue'
import Sesi12GeolocationPage from '../views/Sesi12GeolocationPage.vue'
import Sesi12PreferencesPage from '../views/Sesi12PreferencesPage.vue'
import Sesi14PluginsPage from '../views/Sesi14PluginsPage.vue'
import Sesi14CameraPage from '../views/Sesi14CameraPage.vue'
import Sesi14GeolocationPage from '../views/Sesi14GeolocationPage.vue'
import Sesi14AdvancedPage from '../views/Sesi14AdvancedPage.vue'
import Sesi15IntegrationPage from '../views/Sesi15IntegrationPage.vue'
import Sesi15CrudPage from '../views/Sesi15CrudPage.vue'
import Sesi15ApiPage from '../views/Sesi15ApiPage.vue'
import Sesi15PwaPage from '../views/Sesi15PwaPage.vue'
import Sesi15ProjectPage from '../views/Sesi15ProjectPage.vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/home',
    name: 'Home',
    component: HomePage
  },
  // Sesi 3: Vue Fundamentals
  {
    path: '/sesi3-basics',
    name: 'Sesi3Basics',
    component: Sesi3BasicsPage
  },
  {
    path: '/sesi3-computed',
    name: 'Sesi3Computed',
    component: Sesi3ComputedPage
  },
  // Sesi 4: Vue Router
  {
    path: '/sesi4-router',
    name: 'Sesi4Router',
    component: Sesi4RouterPage
  },
  {
    path: '/sesi4-basic',
    name: 'Sesi4Basic',
    component: Sesi4BasicPage
  },
  {
    path: '/sesi4-params/:id',
    name: 'Sesi4Params',
    component: Sesi4ParamsPage
  },
  {
    path: '/sesi4-query',
    name: 'Sesi4Query',
    component: Sesi4QueryPage
  },
  {
    path: '/sesi4-lazy',
    name: 'Sesi4Lazy',
    component: Sesi4LazyPage
  },
  // Sesi 5: Event Handling & DOM
  {
    path: '/sesi5-events',
    name: 'Sesi5Events',
    component: Sesi5EventsPage
  },
  {
    path: '/sesi5-dom',
    name: 'Sesi5Dom',
    component: Sesi5DomPage
  },
  {
    path: '/sesi5-form',
    name: 'Sesi5Form',
    component: Sesi5FormPage
  },
  // Sesi 6: Ionic Setup
  {
    path: '/sesi6-setup',
    name: 'Sesi6Setup',
    component: Sesi6SetupPage
  },
  // Sesi 7: Vue & Ionic Integration
  {
    path: '/sesi7-components',
    name: 'Sesi7Components',
    component: Sesi7ComponentsPage
  },
  {
    path: '/sesi7-buttons',
    name: 'Sesi7Buttons',
    component: Sesi7ButtonsPage
  },
  {
    path: '/sesi7-layout',
    name: 'Sesi7Layout',
    component: Sesi7LayoutPage
  },
  // Sesi 8: Ionic Navigation
  {
    path: '/sesi8-structure',
    name: 'Sesi8Structure',
    component: Sesi8StructurePage
  },
  {
    path: '/sesi8-tabs',
    name: 'Sesi8Tabs',
    component: Sesi8TabsPage,
    children: [
      {
        path: 'tab1',
        name: 'Sesi8Tab1',
        component: Sesi8Tab1Page
      },
      {
        path: 'tab2',
        name: 'Sesi8Tab2',
        component: Sesi8Tab2Page
      },
      {
        path: 'tab3',
        name: 'Sesi8Tab3',
        component: Sesi8Tab3Page
      }
    ]
  },
  {
    path: '/sesi8-menu',
    name: 'Sesi8Menu',
    component: Sesi8MenuPage
  },
  // Sesi 9: Composition API & Lifecycle
  {
    path: '/sesi9-composition',
    name: 'Sesi9Composition',
    component: Sesi9CompositionPage
  },
  {
    path: '/sesi9-lifecycle',
    name: 'Sesi9Lifecycle',
    component: Sesi9LifecyclePage
  },
  {
    path: '/sesi9-state',
    name: 'Sesi9State',
    component: Sesi9StateManagementPage
  },
  // Sesi 10: Layout & Theming
  {
    path: '/sesi10-layout',
    name: 'Sesi10Layout',
    component: Sesi10LayoutPage
  },
  {
    path: '/sesi10-theming',
    name: 'Sesi10Theming',
    component: Sesi10ThemingPage
  },
  {
    path: '/sesi10-responsive',
    name: 'Sesi10Responsive',
    component: Sesi10ResponsivePage
  },
  // Sesi 11: UI Components
  {
    path: '/sesi11-components',
    name: 'Sesi11Components',
    component: Sesi11ComponentsPage
  },
  {
    path: '/sesi11-input',
    name: 'Sesi11Input',
    component: Sesi11InputPage
  },
  {
    path: '/sesi11-list',
    name: 'Sesi11List',
    component: Sesi11ListPage
  },
  {
    path: '/sesi11-alert',
    name: 'Sesi11Alert',
    component: Sesi11AlertPage
  },
  {
    path: '/sesi11-modal',
    name: 'Sesi11Modal',
    component: Sesi11ModalPage
  },
  {
    path: '/sesi11-card',
    name: 'Sesi11Card',
    component: Sesi11CardPage
  },
  // Sesi 12: Native APIs
  {
    path: '/sesi12-native',
    name: 'Sesi12Native',
    component: Sesi12NativePage
  },
  {
    path: '/sesi12-camera',
    name: 'Sesi12Camera',
    component: Sesi12CameraPage
  },
  {
    path: '/sesi12-geolocation',
    name: 'Sesi12Geolocation',
    component: Sesi12GeolocationPage
  },
  {
    path: '/sesi12-preferences',
    name: 'Sesi12Preferences',
    component: Sesi12PreferencesPage
  },
  // Sesi 14: Advanced Plugins
  {
    path: '/sesi14-plugins',
    name: 'Sesi14Plugins',
    component: Sesi14PluginsPage
  },
  {
    path: '/sesi14-camera',
    name: 'Sesi14Camera',
    component: Sesi14CameraPage
  },
  {
    path: '/sesi14-geolocation',
    name: 'Sesi14Geolocation',
    component: Sesi14GeolocationPage
  },
  {
    path: '/sesi14-advanced',
    name: 'Sesi14Advanced',
    component: Sesi14AdvancedPage
  },
  // Sesi 15: Full App Integration
  {
    path: '/sesi15-integration',
    name: 'Sesi15Integration',
    component: Sesi15IntegrationPage
  },
  {
    path: '/sesi15-crud',
    name: 'Sesi15Crud',
    component: Sesi15CrudPage
  },
  {
    path: '/sesi15-api',
    name: 'Sesi15Api',
    component: Sesi15ApiPage
  },
  {
    path: '/sesi15-pwa',
    name: 'Sesi15Pwa',
    component: Sesi15PwaPage
  },
  {
    path: '/sesi15-project',
    name: 'Sesi15Project',
    component: Sesi15ProjectPage
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
