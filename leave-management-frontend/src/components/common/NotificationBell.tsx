import { Badge, Dropdown, List, Button, Menu } from "antd";
import { BellOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import { markAsRead, clearAll } from "../../features/notifications/notificationSlice";

export default function NotificationBell() {
  const notifications = useSelector(
    (state: RootState) => state.notifications.list
  );
  const dispatch = useDispatch();

  const unread = notifications.filter((n) => !n.read).length;

  const menu = (
    <div style={{ width: 320 }}>
      <List
        dataSource={notifications}
        locale={{ emptyText: "No notifications" }}
        renderItem={(item) => (
          <List.Item
            onClick={() => dispatch(markAsRead(item.id))}
            style={{
              background: item.read ? "#fff" : "#e6f7ff",
              cursor: "pointer",
            }}
          >
            <List.Item.Meta
              title={item.message}
              description={item.time}
            />
          </List.Item>
        )}
      />
      <Button type="link" block onClick={() => dispatch(clearAll())}>
        Clear All
      </Button>
      <Menu.Item key="/profile">Profile</Menu.Item>
    </div>
  );

  return (
    <Dropdown
    trigger={["click"]}
    placement="bottomRight"
    dropdownRender={() => menu}
  >
    <span style={{ cursor: "pointer" }}>
      <Badge count={unread} offset={[-5, 5]}>
        <BellOutlined style={{ fontSize: 20 }} />
      </Badge>
    </span>
  </Dropdown>
  );
}
