import { Routes, Route } from "react-router-dom";
import Login from "../features/auth/Login";
import Dashboard from "../pages/Dashboard";
import ApplyLeave from "../pages/ApplyLeave";
import ManagerApprovals from "../pages/ManagerApprovals";
// import AdminDashboard from "../pages/AdminDashboard";
import ProtectedRoute from "../features/auth/ProtectedRoute";
import AppLayout from "../components/layout/AppLayout";
import EmployeeDashboard from "../pages/EmployeeDashboard";
import LeaveBalance from "../pages/LeaveBalance";
import LeaveCalendar from "../pages/LeaveCalender";
import AdminUsers from "../pages/admin/AdminUsers";
import LeavePolicies from "../pages/admin/LeavePolicies";
import Profile from "../pages/Profile";

export default function AppRoutes() {
    return (
        <Routes>
            {/* Public */}
            <Route path="/login" element={<Login />} />

            {/* Protected with layout */}
            <Route
                path="/"
                element={
                    <ProtectedRoute>
                        <AppLayout>
                            <Dashboard />
                        </AppLayout>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/apply"
                element={
                    <ProtectedRoute role="EMPLOYEE">
                        <AppLayout>
                            <ApplyLeave />
                        </AppLayout>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/employee/leaves"
                element={
                    <ProtectedRoute role="EMPLOYEE">
                        <AppLayout>
                            <EmployeeDashboard />
                        </AppLayout>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/employee/balance"
                element={
                    <ProtectedRoute role="EMPLOYEE">
                        <AppLayout>
                            <LeaveBalance />
                        </AppLayout>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/calendar"
                element={
                    <ProtectedRoute>
                        <AppLayout>
                            <LeaveCalendar />
                        </AppLayout>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/manager"
                element={
                    <ProtectedRoute role="MANAGER">
                        <AppLayout>
                            <ManagerApprovals />
                        </AppLayout>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/admin/users"
                element={
                    <ProtectedRoute role="ADMIN">
                        <AppLayout>
                            <AdminUsers />
                        </AppLayout>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/admin/policies"
                element={
                    <ProtectedRoute role="ADMIN">
                        <AppLayout>
                            <LeavePolicies />
                        </AppLayout>
                    </ProtectedRoute>
                }
            />
            
            <Route
                path="/profile"
                element={
                    <ProtectedRoute>
                        <AppLayout>
                            <Profile />
                        </AppLayout>
                    </ProtectedRoute>
                }
            />
            {/* <Route
                path="/admin"
                element={
                    <ProtectedRoute role="ADMIN">
                        <AppLayout>
                            <AdminDashboard />
                        </AppLayout>
                    </ProtectedRoute>
                }
            /> */}
        </Routes>
    );
}
