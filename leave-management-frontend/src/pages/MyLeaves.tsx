import { Table, Tag } from "antd";
import { useGetMyLeavesQuery } from "../features/leave/leaveApi";

export default function MyLeaves() {
  const { data = [], isLoading } = useGetMyLeavesQuery();

  const columns = [
    { title: "From", dataIndex: "from" },
    { title: "To", dataIndex: "to" },
    { title: "Reason", dataIndex: "reason" },
    {
      title: "Status",
      dataIndex: "status",
      render: (status:string) => (
        <Tag color={status === "APPROVED" ? "green" : status === "REJECTED" ? "red" : "gold"}>
          {status}
        </Tag>
      ),
    },
  ];

  return <Table loading={isLoading} dataSource={data} columns={columns} rowKey="id" />;
}
