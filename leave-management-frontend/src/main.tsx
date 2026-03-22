import "antd/dist/reset.css";
import React from "react";
import ReactDOM from "react-dom/client";
import { ConfigProvider,  App as AntApp  } from "antd";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import App from "./App";
import { store, persistor } from "./app/store";
import { PersistGate } from "redux-persist/integration/react";
import "./config/dayjs";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <ConfigProvider
          theme={{
            token: {
              colorPrimary: "#1677ff",
              borderRadius: 6,
            },
          }}
        >
         <PersistGate loading={null} persistor={persistor}>
         <AntApp>
        <App />
        </AntApp>
      </PersistGate>
        </ConfigProvider>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);

