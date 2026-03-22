import { Button, Switch, Table, Tag, Select } from "antd";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import { toggleStatus, updateUser } from "../../features/admin/userSlice";

export default function AdminUsers() {
  const users = useSelector(
    (state: RootState) => state.adminUsers.users
  );
  const dispatch = useDispatch();

  const columns = [
    { title: "Name", dataIndex: "name" },
    { title: "Email", dataIndex: "email" },
    {
      title: "Role",
      render: (_: any, record: any) => (
        <Select
          value={record.role}
          onChange={(role) =>
            dispatch(updateUser({ ...record, role }))
          }
          options={[
            { value: "EMPLOYEE", label: "Employee" },
            { value: "MANAGER", label: "Manager" },
            { value: "ADMIN", label: "Admin" },
          ]}
        />
      ),
    },
    {
      title: "Status",
      render: (_: any, record: any) => (
        <Tag color={record.active ? "green" : "red"}>
          {record.active ? "Active" : "Disabled"}
        </Tag>
      ),
    },
    {
      title: "Action",
      render: (_: any, record: any) => (
        <Switch
          checked={record.active}
          onChange={() => dispatch(toggleStatus(record.id))}
        />
      ),
    },
  ];

  return (
    <>
      <h2>User Management</h2>
      <Table rowKey="id" columns={columns} dataSource={users} />
    </>
  );
}
