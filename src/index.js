import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import Home from "./pages/Home";
import Service from "./pages/Service";
import Contact from "./pages/Contact";

import { BrowserRouter, Route, Routes } from "react-router";
import About from "./pages/About";
import Users from "./pages/Users";

import App from "./App.js";
import Dashboard from "./pages/Dashboard.js";
import Analytics from "./pages/Analytics.js";
import Login from "./pages/Login.js";
import Error from "./pages/Error.js";
import Settings from "./pages/Settings.js";
import Profile from "./pages/Profile.js";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Service />} />
        <Route path="contact" element={<Contact />} />
        <Route path="login" element={<Login />} />
        <Route path="users/:userId" element={<Users />} />

        <Route path="dashboard" element={<Dashboard />}>
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Route>

      <Route path="*" element={<Error />} />
    </Routes>
  </BrowserRouter>
);
