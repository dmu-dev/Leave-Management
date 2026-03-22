import { Card, Col, Row, Statistic } from "antd";
import { useGetPendingLeavesQuery } from "../features/leave/leaveApi";

export default function AdminDashboard() {
  const { data = [] } = useGetPendingLeavesQuery();

  const pending = data.length;

  return (
    <>
      <h2>Admin Dashboard</h2>

      <Row gutter={16}>
        <Col span={8}>
          <Card>
            <Statistic title="Pending Approvals" value={pending} />
          </Card>
        </Col>

        <Col span={8}>
          <Card>
            <Statistic title="Total Employees" value={42} />
          </Card>
        </Col>

        <Col span={8}>
          <Card>
            <Statistic title="System Status" value="Online" />
          </Card>
        </Col>
      </Row>
    </>
  );
}
