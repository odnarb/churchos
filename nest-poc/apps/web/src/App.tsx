import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { NotFoundPage } from './components/shared/NotFoundPage';
import { RequireAuth } from './features/auth/RequireAuth';
import { SignInPage } from './features/auth/SignInPage';
import { CalendarPage } from './features/calendar/CalendarPage';
import { DashboardPage } from './features/dashboard/DashboardPage';
import { EventDetailPage } from './features/events/EventDetailPage';
import { FollowUpQueuePage } from './features/follow-up/FollowUpQueuePage';
import { ServingPlanPage } from './features/serving/ServingPlanPage';
import { TeamsPage } from './features/teams/TeamsPage';
import { appRoutes } from './lib/routes';

type Theme = 'light' | 'dark';

const themeStorageKey = 'churchos-theme';

function resolveInitialTheme(): Theme {
  const savedTheme = window.localStorage.getItem(themeStorageKey);

  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }

  return 'dark';
}

function App() {
  const [theme, setTheme] = useState<Theme>(() => resolveInitialTheme());

  useEffect(() => {
    const rootElement = document.documentElement;
    const isDark = theme === 'dark';

    rootElement.classList.toggle('dark', isDark);
    window.localStorage.setItem(themeStorageKey, theme);
  }, [theme]);

  const handleThemeToggle = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'));
  };

  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  return (
    <Routes>
      <Route path="/" element={<Navigate to={appRoutes.dashboard} replace />} />
      <Route
        path={appRoutes.signIn}
        element={<SignInPage theme={theme} onThemeToggle={handleThemeToggle} nextTheme={nextTheme} />}
      />
      <Route element={<RequireAuth />}>
        <Route element={<AppLayout theme={theme} onThemeToggle={handleThemeToggle} nextTheme={nextTheme} />}>
          <Route path={appRoutes.dashboard} element={<DashboardPage />} />
          <Route path={appRoutes.calendar} element={<CalendarPage />} />
          <Route path={appRoutes.followUp} element={<FollowUpQueuePage />} />
          <Route path={appRoutes.teams} element={<TeamsPage />} />
          <Route path="/events/:eventId" element={<EventDetailPage />} />
          <Route path="/events/:eventId/serving-plan" element={<ServingPlanPage />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
