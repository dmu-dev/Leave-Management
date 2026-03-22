import { Table, Switch, InputNumber, Checkbox, Typography } from "antd";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import { togglePolicy, updatePolicy } from "../../features/policies/leavePolicySlice";

const { Title } = Typography;

export default function LeavePolicies() {
  const policies = useSelector((state: RootState) => state.leavePolicy.policies);
  const dispatch = useDispatch();

  const columns = [
    { title: "Leave Type", dataIndex: "name" },
    {
      title: "Max / Year",
      render: (_: any, record: any) => (
        <InputNumber
          value={record.max}
          onChange={(value) =>
            dispatch(updatePolicy({ ...record, max: value }))
          }
        />
      ),
    },
    {
      title: "Carry Forward",
      render: (_: any, record: any) => (
        <Checkbox
          checked={record.carryForward}
          onChange={(e) =>
            dispatch(updatePolicy({ ...record, carryForward: e.target.checked }))
          }
        />
      ),
    },
    {
      title: "Paid",
      render: (_: any, record: any) => (
        <Checkbox
          checked={record.paid}
          onChange={(e) =>
            dispatch(updatePolicy({ ...record, paid: e.target.checked }))
          }
        />
      ),
    },
    {
      title: "Active",
      render: (_: any, record: any) => (
        <Switch
          checked={record.active}
          onChange={() => dispatch(togglePolicy(record.id))}
        />
      ),
    },
  ];

  return (
    <>
      <Title level={3}>Leave Policies</Title>
      <Table rowKey="id" dataSource={policies} columns={columns} />
    </>
  );
}
