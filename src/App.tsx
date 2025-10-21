import { Provider } from 'react-redux';
import Home from './pages/Home';
import { store } from './redux';
import './App.css';

const App = () => {
  return (
    <Provider store={store}>
      <div className="bg-gray-100 min-h-screen">
        <Home />
      </div>
    </Provider>
  );
}

export default App;
