import { Table, Button, Space, message } from "antd";
import {
  useGetPendingLeavesQuery,
  useUpdateLeaveStatusMutation,
} from "../features/leave/leaveApi";

export default function ManagerApprovals() {
  const { data = [], isLoading, refetch } = useGetPendingLeavesQuery();
  const [updateLeave] = useUpdateLeaveStatusMutation();

  const update = async (id: string, status: "APPROVED" | "REJECTED") => {
    await updateLeave({ id, status });
    message.success("Leave updated");
    refetch();
  };

  const columns = [
    { title: "Employee", dataIndex: ["user", "name"] },
    { title: "From", dataIndex: "from" },
    { title: "To", dataIndex: "to" },
    { title: "Reason", dataIndex: "reason" },
    {
      title: "Action",
      render: (row) => (
        <Space>
          <Button type="primary" onClick={() => update(row.id, "APPROVED")}>
            Approve
          </Button>
          <Button danger onClick={() => update(row.id, "REJECTED")}>
            Reject
          </Button>
        </Space>
      ),
    },
  ];

  return <Table loading={isLoading} dataSource={data} columns={columns} rowKey="id" />;
}
