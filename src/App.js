import LoginPage from "./pages/LoginPage";
import { LanguageProvider } from "./context/LanguageContext";


function App() {
  return (
    <LanguageProvider>
      <LoginPage />
    </LanguageProvider>
  );
}

export default App;