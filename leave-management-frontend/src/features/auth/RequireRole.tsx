import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import type { UserRole } from "../../types/user";
import type { JSX } from "react";

export default function RequireRole({
  role,
  children,
}: {
  role: UserRole[];
  children: JSX.Element;
}) {
  const userRole = useSelector(
    (state: RootState) => state.auth.user?.role
  );

  if (!userRole || !role.includes(userRole)) {
    return <div>Access Denied</div>;
  }

  return children;
}
