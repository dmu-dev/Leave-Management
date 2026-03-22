import { Card, Form, DatePicker, Input, Button, message } from "antd";
import { useApplyLeaveMutation } from "../features/leave/leaveApi";

export default function ApplyLeave() {
  const [applyLeave, { loading }] = useApplyLeaveMutation();

  const onFinish = async (values) => {
    try {
      await applyLeave({
        from: values.from.format("YYYY-MM-DD"),
        to: values.to.format("YYYY-MM-DD"),
        reason: values.reason,
      }).unwrap();

      message.success("Leave request submitted");
    } catch {
      message.error("Failed to submit leave");
    }
  };

  return (
    <Card title="Apply Leave">
      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item name="from" label="From" rules={[{ required: true }]}>
          <DatePicker />
        </Form.Item>

        <Form.Item name="to" label="To" rules={[{ required: true }]}>
          <DatePicker />
        </Form.Item>

        <Form.Item name="reason" label="Reason" rules={[{ required: true }]}>
          <Input.TextArea rows={3} />
        </Form.Item>

        <Button type="primary" htmlType="submit" loading={loading}>
          Submit
        </Button>
      </Form>
    </Card>
  );
}
