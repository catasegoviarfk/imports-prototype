import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import OperationsDashboard from './pages/OperationsDashboard';
import ImportPage from './pages/ImportPage';
import OperationRequestPage from './pages/OperationRequestPage';
export default function App() {
    return (_jsx(BrowserRouter, { children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(OperationsDashboard, {}) }), _jsx(Route, { path: "/import/:id", element: _jsx(ImportPage, {}) }), _jsx(Route, { path: "/operation-request", element: _jsx(OperationRequestPage, {}) })] }) }));
}
