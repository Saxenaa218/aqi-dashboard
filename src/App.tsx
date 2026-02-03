import { Provider } from 'react-redux';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './pages/Home';
import Test from './pages/Test';
import { store } from './redux';
import './App.css';

const App = () => {
  return (
    <Provider store={store}>
      <Router>
        <div className="bg-gray-100 min-h-screen">
          <Switch>
            <Route exact path="/" component={Home} />
            <Route path="/test" component={Test} />
          </Switch>
        </div>
      </Router>
    </Provider>
  );
}

export default App;
