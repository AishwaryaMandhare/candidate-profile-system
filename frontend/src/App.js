import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store/store';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="App">
          <h1>Candidate Profile System</h1>
          {/* Routes will be added here */}
        </div>
      </Router>
    </Provider>
  );
}

export default App;
