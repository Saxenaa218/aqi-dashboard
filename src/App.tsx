import { Provider } from 'react-redux';
import Recorder from './pages/Recorder';
import { store } from './redux';
import './App.css';

const App = () => {
  return (
    <Provider store={store}>
      <div className="bg-gray-100 min-h-screen">
        <Recorder />
      </div>
    </Provider>
  );
}

export default App;
