import { Layout, Menu } from "antd";
import {
  UserOutlined,
  FileTextOutlined,
  TeamOutlined,
  DashboardOutlined,
  PieChartOutlined,
  CalendarOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import { useNavigate } from "react-router-dom";
import NotificationBell from "../common/NotificationBell";
import { Header } from "antd/es/layout/layout";

const { Sider, Content } = Layout;

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const user = useSelector((state: RootState) => state.auth.user);
  const navigate = useNavigate();

  const menuItems = [
    user?.role === "EMPLOYEE" && {
      key: "/",
      icon: <DashboardOutlined />,
      label: "Dashboard",
    },
    user?.role === "EMPLOYEE" && {
      key: "/apply",
      icon: <DashboardOutlined />,
      label: "Apply Leave",
    },
    user?.role === "EMPLOYEE" && {
      key: "/employee/leaves",
      icon: <FileTextOutlined />,
      label: "My Leaves",
    },
    user?.role === "EMPLOYEE" && {
      key: "/employee/balance",
      label: "Leave Balance",
      icon: <PieChartOutlined />,
    },
    user?.role === "EMPLOYEE" && {
      key: "/calendar",
      label: "Leave Calendar",
      icon: <CalendarOutlined />,
    },

    user?.role === "MANAGER" && {
      key: "/manager",
      icon: <TeamOutlined />,
      label: "Team Requests",
    },
    user?.role === "MANAGER" && {
      key: "/calendar",
      label: "Leave Calendar",
      icon: <CalendarOutlined />,
    },

    user?.role === "ADMIN" && {
      key: "/admin",
      icon: <UserOutlined />,
      label: "Admin Panel",
    },
    user?.role === "ADMIN" && {
      key: "/admin/users",
      label: "User Management",
      icon: <TeamOutlined />,
    },
    user?.role === "ADMIN" && {
      key: "/admin/policies",
      label: "Leave Policies",
      icon: <SettingOutlined />,
    },
  ].filter(Boolean);

  if (!user) return null;
  return (
    <>
      <Header
        style={{
          background: "rgb(245, 245,245)",
          display: "flex",
          justifyContent: "space-between",
          padding: "10px 24px",
          alignItems: "center",
        }}
      >
        <div style={{ fontSize: 21 }}>
          Leave Management System
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <NotificationBell />
          {/* <UserMenu /> */}
        </div>
      
      </Header>
      <hr></hr>
      <Layout style={{ minHeight: "100vh" }}>

        <Sider>
          <div style={{ color: "white", padding: 16, fontWeight: "bold" }}>
            Leave System
          </div>
          {/* <Menu.Item key="/profile">Profile</Menu.Item> */}
          <Menu
            theme="dark"
            mode="inline"
            items={menuItems as any}
            onClick={({ key }) => navigate(key)}
          />

        </Sider>

        <Layout>
          <Content style={{ margin: 24 }}>{children}</Content>
        </Layout>
      </Layout>
    </>
  );
}
