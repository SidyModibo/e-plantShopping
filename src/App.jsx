import "./App.css";
import AboutUs from "./components/AboutUs";
import CartPage from "./components/CartPage";
import LandingPage from "./components/LandingPage";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import React, { useState } from "react";
import { Provider } from "react-redux";
import { store } from "./app/store";

function AppContent() {
  const [currentPage, setCurrentPage] = useState('landing');

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage setCurrentPage={setCurrentPage} />;
      case 'products':
        return <ProductList />;
      case 'cart':
        return <CartPage setCurrentPage={setCurrentPage} />;
      case 'about':
        return <AboutUs />;
      default:
        return <LandingPage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="app">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
