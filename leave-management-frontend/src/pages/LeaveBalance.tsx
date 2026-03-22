import { Card, Col, Row, Progress, Typography, Tag } from "antd";
import { useSelector } from "react-redux";
import type { RootState } from "../app/store";

const { Title } = Typography;

export default function LeaveBalance() {
  const balances = useSelector(
    (state: RootState) => state.leaveBalance.balances
  );

  return (
    <>
      <Title level={3}>My Leave Balance</Title>

      <Row gutter={16}>
        {balances.map((b) => {
          const percent = Math.round((b.used / b.total) * 100);
          const remaining = b.total - b.used;

          return (
            <Col span={8} key={b.type}>
              <Card>
                <h3>{b.type}</h3>
                <Progress percent={percent} />

                <p>
                  Used: <b>{b.used}</b> / {b.total}
                </p>

                <Tag color={remaining < 3 ? "red" : "green"}>
                  Remaining: {remaining}
                </Tag>
              </Card>
            </Col>
          );
        })}
      </Row>
    </>
  );
}
