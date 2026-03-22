import { Card, Table, Tag, Button, Space, message } from "antd";
import {
  useGetMyLeavesQuery,
  useCancelLeaveMutation,
} from "../features/leave/leaveApi";

export default function EmployeeDashboard() {
  const { data: leaves = [], isLoading, refetch } = useGetMyLeavesQuery();
  const [cancelLeave, { isLoading: canceling }] = useCancelLeaveMutation();

  const cancel = async (id: string) => {
    await cancelLeave(id);
    message.success("Leave cancelled");
    refetch();
  };

  const columns = [
    { title: "From", dataIndex: "from" },
    { title: "To", dataIndex: "to" },
    { title: "Reason", dataIndex: "reason" },
    {
      title: "Status",
      dataIndex: "status",
      render: (s) => (
        <Tag color={s === "PENDING" ? "gold" : s === "APPROVED" ? "green" : "red"}>
          {s}
        </Tag>
      ),
    },
    {
      title: "Action",
      render: (row) =>
        row.status === "PENDING" && (
          <Button danger loading={canceling} onClick={() => cancel(row.id)}>
            Cancel
          </Button>
        ),
    },
  ];

  return (
    <>
      <h2>My Leave Requests</h2>

      <Card>
        <Table
          loading={isLoading}
          dataSource={leaves}
          columns={columns}
          rowKey="id"
        />
      </Card>
    </>
  );
}
