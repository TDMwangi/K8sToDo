import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { Layout } from './components/layout/Layout';
import { Home } from './components/Home';

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
