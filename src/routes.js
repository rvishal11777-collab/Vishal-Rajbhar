// Address -> page. Add a new page here.
import Home from './pages/Home.jsx';
import Work from './pages/Work.jsx';
import ServiceEditing from './pages/ServiceEditing.jsx';
import ServiceMotion from './pages/ServiceMotion.jsx';
import ServiceAi from './pages/ServiceAi.jsx';
import ServiceRealEstate from './pages/ServiceRealEstate.jsx';
import ServiceEvents from './pages/ServiceEvents.jsx';
import ServiceSocial from './pages/ServiceSocial.jsx';

export const routes = {
  '/': Home,
  '/work': Work,
  '/services/editing': ServiceEditing,
  '/services/motion': ServiceMotion,
  '/services/ai': ServiceAi,
  '/services/real-estate': ServiceRealEstate,
  '/services/events': ServiceEvents,
  '/services/social': ServiceSocial
};
