import { Provider } from "react-redux";
import { BrowserRouter } from "react-router";
import { store } from "../store/store";

export const withProviders = (component: React.ReactNode) => {
  return (
    <Provider store={store}>
      <BrowserRouter>{component}</BrowserRouter>
    </Provider>
  );
};
