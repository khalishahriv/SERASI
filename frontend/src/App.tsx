import Router from "./router";
import { FormProvider } from "./context/FormContext";

function App() {
  return (
    <FormProvider>
      <Router />
    </FormProvider>
  );
}

export default App;