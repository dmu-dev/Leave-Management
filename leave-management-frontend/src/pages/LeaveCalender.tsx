import { Calendar, Badge } from "antd";
import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import dayjs from "../config/dayjs";

export default function LeaveCalendar() {
  const leaves = useSelector((state: RootState) => state.calendar.leaves);

  const dateCellRender = (value: dayjs.Dayjs) => {
    const dayLeaves = leaves.filter(
      (l) =>
        value.isBetween(l.from, l.to, "day", "[]")
    );

    return (
      <ul style={{ listStyle: "none", padding: 0 }}>
        {dayLeaves.map((l) => (
          <li key={l.id}>
            <Badge
              status={l.status === "APPROVED" ? "success" : "warning"}
              text={l.name}
            />
          </li>
        ))}
      </ul>
    );
  };

  return (
    <>
      <h2>Leave Calendar</h2>
      <Calendar cellRender={dateCellRender} />
    </>
  );
}
