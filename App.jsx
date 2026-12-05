import React from 'react';
import RootNavigator from './src/routes/RootNavigator';
import { Provider } from 'react-redux';
import store from './src/redux/stores/store'

const App = () => {
  return (
    <Provider store={store}>
      <RootNavigator />
    </Provider>
  );
};

export default App;
