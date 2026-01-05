// rafce
import { useEffect, useState } from "react";

const AdminManageUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    try {
      const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
      setUsers(storedUsers);
    } catch {
      setUsers([]);
    }
  }, []);

  const deleteUser = (index) => {
    const updatedUsers = users.filter((_, i) => i !== index);
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  };

  const blockUser = (index) => {
    const updatedUsers = [...users];
    updatedUsers[index].blocked = !updatedUsers[index].blocked;
    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-emerald-900 mb-4">Manage Users</h1>

      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <div className="space-y-4">
          {users.map((user, index) => (
            <div key={index} className="bg-white p-4 rounded shadow flex justify-between items-center">
              <div>
                <p className="font-bold">{user.name}</p>
                <p>Email: {user.email}</p>
                <p>Status: {user.blocked ? "Blocked" : "Active"}</p>
              </div>
              <div className="space-x-2">
                <button
                  onClick={() => blockUser(index)}
                  className={`px-3 py-1 rounded text-white ${user.blocked ? "bg-green-500" : "bg-yellow-500"}`}
                >
                  {user.blocked ? "Unblock" : "Block"}
                </button>
                <button
                  onClick={() => deleteUser(index)}
                  className="px-3 py-1 bg-red-500 text-white rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminManageUsers;
