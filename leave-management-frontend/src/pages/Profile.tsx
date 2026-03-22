import { Card, Input, Button, Switch, Upload, Typography } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../app/store";
import { updateProfile, updateSettings } from "../features/profile/profileSlice";

const { Title } = Typography;

export default function Profile() {
  const profile = useSelector((state: RootState) => state.profile);
  const dispatch = useDispatch();

  return (
    <>
      <Title level={3}>My Profile</Title>

      <Card style={{ maxWidth: 500 }}>
        <Input
          value={profile.name}
          placeholder="Name"
          onChange={(e) =>
            dispatch(updateProfile({ name: e.target.value }))
          }
          style={{ marginBottom: 10 }}
        />

        <Input
          value={profile.email}
          placeholder="Email"
          onChange={(e) =>
            dispatch(updateProfile({ email: e.target.value }))
          }
          style={{ marginBottom: 10 }}
        />

        <Upload>
          <Button icon={<UploadOutlined />}>Upload Avatar</Button>
        </Upload>

        <hr />

        <h4>Notifications</h4>

        Email Alerts
        <Switch
          checked={profile.settings.emailAlerts}
          onChange={(val) =>
            dispatch(
              updateSettings({ ...profile.settings, emailAlerts: val })
            )
          }
        />

        <br />

        Leave Alerts
        <Switch
          checked={profile.settings.leaveAlerts}
          onChange={(val) =>
            dispatch(
              updateSettings({ ...profile.settings, leaveAlerts: val })
            )
          }
        />

        <hr />

        <Button type="primary">Change Password</Button>
      </Card>
    </>
  );
}
