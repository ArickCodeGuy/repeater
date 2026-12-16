import { AppRouter } from './router';
import './store/store';
import { PopupHost } from './components/Popup/PopupHost';
import { AlertHost } from './components/Alert/AlertHost';

function App() {
  return (
    <>
      <AppRouter />
      <PopupHost />
      <AlertHost />
    </>
  );
}

export default App;
