import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./components/LandingPage";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

import Profile from "./pages/Profile";
import History from "./pages/History";



const queryClient = new QueryClient();

export default function App() {

return (

<QueryClientProvider client={queryClient}>

<BrowserRouter>

<Routes>

<Route path="/" element={<LandingPage />} />

<Route path="/login" element={<Login />} />

<Route path="*" element={<NotFound />} />

<Route path="/profile" element={<Profile />} />

<Route path="/history" element={<History />} />

</Routes>

</BrowserRouter>

</QueryClientProvider>

);

}

