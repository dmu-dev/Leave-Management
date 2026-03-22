import { Layout, Menu } from "antd";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import { useNavigate } from "react-router-dom";

const { Sider } = Layout;

export default function Sidebar() {
  const { user } = useSelector((state: RootState) => state.auth);
  const navigate = useNavigate();

  const items = [
    user?.role === "EMPLOYEE" && { key: "/apply", label: "Apply Leave" },
    user?.role === "EMPLOYEE" && { key: "/employee/leaves", label: "Employee Dashboard" },
    user?.role === "EMPLOYEE" && { key: "/employee/balance", label: "Leave Balance" },
    user?.role === "EMPLOYEE" && { key: "/calendar", label: "Leave Calender" },
    user?.role === "MANAGER" && { key: "/manager", label: "Approvals" },
    user?.role === "MANAGER" && { key: "/calendar", label: "Leave Calender" },
    user?.role === "ADMIN" && { key: "/admin", label: "Admin Panel" },
    user?.role === "ADMIN" && { key: "/admin/users", label: "Admin Users" },
    user?.role === "ADMIN" && { key: "/admin/policies", label: "Leave Policies" },
  ].filter(Boolean);

  return (
    <Sider>
      <Menu
        theme="dark"
        mode="inline"
        items={items}
        onClick={({ key }) => navigate(key)}
      />
    </Sider>
  );
}
