import "./App.css";
import Footer from "./components/layouts/Footer";
import Header from "./components/layouts/Header";
import AllRoutes from "./components/routes/AllRoutes";

function App() {
  return (
    <>
    <Header/>
      <AllRoutes />
      <Footer/>
    </>
  );
}

export default App;
