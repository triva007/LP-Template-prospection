import React from 'react';
import { Route, Switch } from 'wouter';
import Header from './components/Header';
import Home from './components/Home';
import CityServicePage from './components/CityServicePage';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-brand-500 selection:text-white">
      <Header />
      <main>
        <Switch>
            <Route path="/" component={Home} />
            {/* Route Dynamique pour le SEO Local Massif */}
            <Route path="/expert/:serviceSlug/:citySlug" component={CityServicePage} />
            
            {/* Fallback 404 - Redirige vers Home pour l'instant pour éviter de perdre l'utilisateur */}
            <Route component={Home} />
        </Switch>
      </main>
      <Footer />
    </div>
  );
};

export default App;