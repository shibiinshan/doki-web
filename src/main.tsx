import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { ThemeProvider } from "@/components/theme-provider";
import { GoogleOAuthProvider } from '@react-oauth/google';

// TODO: Replace with your actual Google Client ID
const GOOGLE_CLIENT_ID = "7358242670-ofjij8d20qm9pgpidj9vb5o6khlvlhjg.apps.googleusercontent.com";

createRoot(document.getElementById("root")!).render(
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
        <ThemeProvider defaultTheme="system" storageKey="doki-ui-theme">
            <App />
        </ThemeProvider>
    </GoogleOAuthProvider>
);
