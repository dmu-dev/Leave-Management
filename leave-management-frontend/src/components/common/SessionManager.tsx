import { useEffect, useRef, useState } from "react";
import { Modal, Typography } from "antd";
import { useDispatch } from "react-redux";
import { logout } from "../../features/auth/authSlice";
import { SESSION_TIMEOUT, WARNING_TIME } from "../../config/session";

const { Text } = Typography;

export default function SessionManager() {
  const dispatch = useDispatch();

  const logoutTimer = useRef<NodeJS.Timeout | null>(null);
  const warningTimer = useRef<NodeJS.Timeout | null>(null);
  const countdownTimer = useRef<NodeJS.Timeout | null>(null);

  const [visible, setVisible] = useState(false);
  const [remaining, setRemaining] = useState(WARNING_TIME / 1000);

  const clearTimers = () => {
    if (logoutTimer.current) clearTimeout(logoutTimer.current);
    if (warningTimer.current) clearTimeout(warningTimer.current);
    if (countdownTimer.current) clearInterval(countdownTimer.current);
  };

  const startCountdown = () => {
    setRemaining(WARNING_TIME / 1000);
    countdownTimer.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearTimers();
          dispatch(logout());
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const resetTimers = () => {
    clearTimers();

    warningTimer.current = setTimeout(() => {
      setVisible(true);
      startCountdown();
    }, SESSION_TIMEOUT - WARNING_TIME);

    logoutTimer.current = setTimeout(() => {
      dispatch(logout());
    }, SESSION_TIMEOUT);
  };

  useEffect(() => {
    resetTimers();

    const events = ["mousemove", "keydown", "click"];
    events.forEach((e) => window.addEventListener(e, resetTimers));

    return () => {
      events.forEach((e) => window.removeEventListener(e, resetTimers));
      clearTimers();
    };
  }, []);

  const stayLoggedIn = () => {
    setVisible(false);
    resetTimers();
  };

  const format = (sec: number) =>
    `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(
      sec % 60
    ).padStart(2, "0")}`;

  return (
    <Modal
      open={visible}
      title="Session Expiring"
      okText="Stay Logged In"
      cancelText="Logout"
      onOk={stayLoggedIn}
      onCancel={() => dispatch(logout())}
    >
      <Text>
        Your session will expire in <b>{format(remaining)}</b>
      </Text>
    </Modal>
  );
}
