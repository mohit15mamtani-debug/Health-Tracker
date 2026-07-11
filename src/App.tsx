import { useState } from 'react';
import { AppHeader } from './components/AppHeader';
import { BottomNav, type TabKey } from './components/BottomNav';
import { XpToastFeed } from './components/XpToastFeed';
import { AchievementToast } from './components/AchievementToast';
import { TodayView } from './views/TodayView';
import { MealsView } from './views/MealsView';
import { SupplementsView } from './views/SupplementsView';
import { WorkoutsView } from './views/WorkoutsView';
import { MeasureView } from './views/MeasureView';
import { AchievementsView } from './views/AchievementsView';

function App() {
  const [tab, setTab] = useState<TabKey>('today');

  return (
    <div className="min-h-screen bg-slate-950">
      <AppHeader />
      <XpToastFeed />
      <AchievementToast />

      {tab === 'today' && <TodayView />}
      {tab === 'meals' && <MealsView />}
      {tab === 'supplements' && <SupplementsView />}
      {tab === 'workouts' && <WorkoutsView />}
      {tab === 'measure' && <MeasureView />}
      {tab === 'achievements' && <AchievementsView />}

      <BottomNav active={tab} onChange={setTab} />
    </div>
  );
}

export default App;
