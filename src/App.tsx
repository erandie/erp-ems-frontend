import { Routes, Route } from "react-router-dom";
import Sidebar from "./component/Sidebar";
import Navbar from "./component/Navbar";

import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Invoices from "./pages/Invoices";
import JournalEntries from "./pages/JournalEntries";
import PurchaseOrders from "./pages/PurchaseOrders";
import ChartOfAccounts from "./pages/ChartOfAccounts";


function App() {
    return (
        <div style={{ display: "flex" }}>
            <Sidebar />

            <div style={{ flex: 1 }}>
                <Navbar />

                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/users" element={<Users />} />
                    <Route path="/invoices" element={<Invoices />} />
                    <Route path="/journal-entries" element={<JournalEntries />} />
                    <Route path="/purchase-orders" element={<PurchaseOrders />} />
                    <Route path="/chart-of-accounts" element={<ChartOfAccounts />} />
                </Routes>
            </div>
        </div>
    );
}

export default App;
