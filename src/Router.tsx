import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/dashboard/Dashboard";
import Setting from "./pages/setting/Setting";
import SetUp from "./pages/setup/SetUp";
import About from "./pages/about/About";

export default function Router() {
    return (
        <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/setting" element={<Setting />} />
            <Route path="/setup" element={<SetUp />} />
            <Route path="/about" element={<About />} />
        </Routes>
    );
}
