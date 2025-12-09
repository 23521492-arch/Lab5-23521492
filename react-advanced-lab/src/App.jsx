import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ErrorBoundary } from 'react-error-boundary';
import store from './store';

// Part 1 Components
import UserProfile from './components/UserProfile';
import ShoppingCart from './components/ShoppingCart';

// Part 2 Components
import Dashboard from './components/Dashboard';
import LoadingSpinner from './components/LoadingSpinner';
// Lazy load AdminPanel (Exercise 2.3)
const AdminPanel = lazy(() => import('./components/AdminPanel'));

// Part 3 Components
import Tabs from './components/Tabs';
import Modal from './components/Modal';

// Part 4 Components
import LoginForm from './components/LoginForm';

// Import CSS
import './App.css';
import { ErrorFallback } from './components/Bomb';

const Home = () => (
  <div className="home-menu">
    <h1>Lab 5: React Advanced - Practical Exercises</h1>
    <nav className="nav-menu">
      <div className="section">
        <h3>Part 1: Complex State</h3>
        <Link to="/ex1-1">Exercise 1.1: User Profile (useReducer)</Link>
        <Link to="/ex1-2">Exercise 1.2: Redux Cart</Link>
      </div>

      <div className="section">
        <h3>Part 2: Performance</h3>
        <Link to="/ex2">Exercise 2.1 & 2.2: Dashboard (useMemo/Callback)</Link>
        <Link to="/admin">Exercise 2.3: Admin Panel (Lazy Loading)</Link>
      </div>

      <div className="section">
        <h3>Part 3: Advanced Patterns</h3>
        <Link to="/ex3-1">Exercise 3.1: Compound Tabs</Link>
        <Link to="/ex3-2">Exercise 3.2: Modal Portal</Link>
      </div>

      <div className="section">
        <h3>Part 4: Testing & Error Handling</h3>
        <Link to="/ex4-1">Exercise 4.1: Login Form (Test Demo)</Link>
        <Link to="/ex4-2">Exercise 4.2: Error Boundary Demo</Link>
      </div>
    </nav>
  </div>
);

// Exercise 3.1 Demo
const TabsDemo = () => (
  <div className="card">
    <h2>Exercise 3.1: Compound Components (Tabs)</h2>
    <Tabs defaultIndex={0}>
      <Tabs.List>
        <Tabs.Tab index={0}>React</Tabs.Tab>
        <Tabs.Tab index={1}>Redux</Tabs.Tab>
        <Tabs.Tab index={2}>Vite</Tabs.Tab>
      </Tabs.List>

      <div className="divider"></div>

      <Tabs.Panel index={0}>
        <h3>React</h3>
        <p>A JavaScript library for building user interfaces.</p>
      </Tabs.Panel>
      <Tabs.Panel index={1}>
        <h3>Redux</h3>
        <p>A Predictable State Container for JS Apps.</p>
      </Tabs.Panel>
      <Tabs.Panel index={2}>
        <h3>Vite</h3>
        <p>Next Generation Frontend Tooling.</p>
      </Tabs.Panel>
    </Tabs>
  </div>
);

// Exercise 3.2 Demo
const ModalDemo = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="card" onClick={() => console.log('Click bubbled to Parent!')}>
      <h2>Exercise 3.2: Portal Modal</h2>
      <p><strong>Challenge:</strong> Click the button inside the modal and check the console. You should see "Click bubbled to Parent!" despite the modal being in a portal.</p>
      <button onClick={() => setIsModalOpen(true)}>Open Modal</button>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2>I am in a Portal!</h2>
        <p>This content is rendered in <code>document.body</code>.</p>
        <div style={{ padding: '20px', backgroundColor: '#f0f0f0', marginTop: '10px' }}>
          <button onClick={() => console.log('Button inside Modal clicked')}>
            Click Me (Triggers Parent Event)
          </button>
        </div>
      </Modal>
    </div>
  );
};

// Exercise 4.2 Demo Container
const ErrorBoundaryDemo = () => {
  const [explode, setExplode] = useState(false);
  const Bomb = () => { throw new Error('Boom!'); };

  return (
    <div className="card">
      <h2>Exercise 4.2: Error Boundary</h2>
      <ErrorBoundary FallbackComponent={ErrorFallback} onReset={() => setExplode(false)}>
        {explode ? <Bomb /> : <button onClick={() => setExplode(true)}>Trigger Error</button>}
      </ErrorBoundary>
    </div>
  );
}


function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="app-container">
          <Link to="/" style={{ position: 'fixed', top: '10px', left: '10px', zIndex: 2000 }}>🏠 Home</Link>

          <div className="main-content" style={{ marginTop: '40px' }}>
            <Routes>
              <Route path="/" element={<Home />} />

              {/* Part 1 */}
              <Route path="/ex1-1" element={<UserProfile />} />
              <Route path="/ex1-2" element={<ShoppingCart />} />

              {/* Part 2 */}
              <Route path="/ex2" element={<Dashboard />} />
              <Route
                path="/admin"
                element={
                  <Suspense fallback={<LoadingSpinner />}>
                    <AdminPanel />
                  </Suspense>
                }
              />

              {/* Part 3 */}
              <Route path="/ex3-1" element={<TabsDemo />} />
              <Route path="/ex3-2" element={<ModalDemo />} />

              {/* Part 4 */}
              <Route path="/ex4-1" element={<LoginForm />} />
              <Route path="/ex4-2" element={<ErrorBoundaryDemo />} />
            </Routes>
          </div>
        </div>
      </Router>
    </Provider>
  );
}

export default App;
