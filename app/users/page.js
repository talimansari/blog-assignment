import { getUsers } from "@/lib/axiosInterceptor";
import UsersList from "./UserList";


export const dynamic = "force-dynamic"; // confirmation SSR

export default async function page() {
  const users = await getUsers();

  return (
    <main className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Users</h1>
       <UsersList key="users" allUsers={users} />
    </main>
  );
}
