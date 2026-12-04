import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'interests' },
  { path: 'interests', loadComponent: () => import('./features/interests/interests.component').then((m) => m.InterestsComponent) },
  { path: 'events', loadComponent: () => import('./features/events-list/events-list.component').then((m) => m.EventsListComponent) },
  { path: 'events/:id', loadComponent: () => import('./features/event-detail/event-detail.component').then((m) => m.EventDetailComponent) },
  { path: 'favorites', loadComponent: () => import('./features/favorites/favorites.component').then((m) => m.FavoritesComponent) },
  { path: 'trending', loadComponent: () => import('./features/trending/trending.component').then((m) => m.TrendingComponent) },
  { path: 'analytics', loadComponent: () => import('./features/analytics/analytics-dashboard.component').then((m) => m.AnalyticsDashboardComponent) },
  { path: 'roulette', loadComponent: () => import('./features/roulette/roulette.component').then((m) => m.RouletteComponent) },
  { path: 'discover', loadComponent: () => import('./features/discover/discover-mode.component').then((m) => m.DiscoverModeComponent) },
  { path: 'badges', loadComponent: () => import('./core/components/badges-showcase.component').then((m) => m.BadgesShowcaseComponent) },
  { path: 'social', loadComponent: () => import('./features/social/social-friends.component').then((m) => m.SocialFriendsComponent) },
  { path: 'calendar', loadComponent: () => import('./features/start/start.component').then((m) => m.StartComponent) },
  { path: 'meetups', loadComponent: () => import('./features/meetups/meetups.component').then((m) => m.MeetupsComponent) },
  { path: 'city-map', loadComponent: () => import('./features/map/map.component').then((m) => m.MapComponent) },
  { path: 'map', redirectTo: 'city-map' },
  { path: 'tg-groups', loadComponent: () => import('./features/tg-groups/tg-groups.component').then((m) => m.TgGroupsComponent) },
  { path: 'create-event', loadComponent: () => import('./features/create-event/create-event.component').then((m) => m.CreateEventComponent) },
  { path: 'profile', loadComponent: () => import('./features/profile/profile.component').then((m) => m.ProfileComponent) },
  { path: '**', redirectTo: 'events' },
];
