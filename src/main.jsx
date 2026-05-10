import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from "react-redux";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { googleClientId } from "./Utils/utils";

import App from "./App";
import { reduxStore } from "./Redux/ConfigStore";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={googleClientId}>
      <Provider store={reduxStore}>
        <App />
      </Provider>
    </GoogleOAuthProvider>
  </StrictMode>,
)
