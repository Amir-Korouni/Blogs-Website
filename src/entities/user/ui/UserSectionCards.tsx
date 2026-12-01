import type { User } from "@/shared/Types/general.type";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../shared/ui/card";

type UserSecType = {
  users: User[];
};

const UserSectionCard = ({ users=[] }: UserSecType) => {
  const userCount = users.length;

  const adminUserCount = users.filter(
    (user) => user.role === "admin"
  ).length;

  const normalUserCount = users.filter(
    (user) => user.role === "user"
  ).length;

  return (
    <section className="grid grid-cols-3 gap-4 px-4 lg:px-6">
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Total Users</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {userCount}
          </CardTitle>
        </CardHeader>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Admin Users</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {adminUserCount}
          </CardTitle>
        </CardHeader>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Normal Users</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {normalUserCount}
          </CardTitle>
        </CardHeader>
      </Card>
    </section>
  );
};

export default UserSectionCard;