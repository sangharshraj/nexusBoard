import { useState } from "react";
import { initialUsers } from "../data/mockData";
import { getInitials } from "../utils/helpers";

/**
 * Manages the users list state and related actions.
 */
export function useUsers() {
  const [users, setUsers] = useState(initialUsers);

  /**
   * Add a new user to the list.
   * @param {{ name: string, email: string, role: string }} userData
   */
  function addUser(userData) {
    setUsers((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: userData.name,
        email: userData.email,
        role: userData.role,
        status: "Active",
        avatar: getInitials(userData.name),
      },
    ]);
  }

  /**
   * Remove a user by id.
   * @param {number} id
   */
  function removeUser(id) {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  }

  /**
   * Filter users by a search string (name or email).
   * @param {string} query
   * @returns {import('../types').User[]}
   */
  function filterUsers(query) {
    const q = query.toLowerCase();
    return users.filter(
      (u) => u.name.toLowerCase().includes(q) || u.email.includes(q)
    );
  }

  return { users, addUser, removeUser, filterUsers };
}
