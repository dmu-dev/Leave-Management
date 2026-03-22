import { Card, Col, Row, Statistic } from "antd";
import { useGetMyLeavesQuery } from "../features/leave/leaveApi";

export default function Dashboard() {
  const { data = [] } = useGetMyLeavesQuery();

  const total = data.length;
  const approved = data.filter(l => l.status === "APPROVED").length;
  const pending = data.filter(l => l.status === "PENDING").length;
  const rejected = data.filter(l => l.status === "REJECTED").length;

  return (
    <>
      <h2>My Leave Dashboard</h2>

      <Row gutter={16}>
        <Col span={6}>
          <Card>
            <Statistic title="Total Requests" value={total} />
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic title="Approved" value={approved} valueStyle={{ color: "green" }} />
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic title="Pending" value={pending} valueStyle={{ color: "#faad14" }} />
          </Card>
        </Col>

        <Col span={6}>
          <Card>
            <Statistic title="Rejected" value={rejected} valueStyle={{ color: "red" }} />
          </Card>
        </Col>
      </Row>
    </>
  );
}
