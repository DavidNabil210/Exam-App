// The backend roles are "USER", "ADMIN" and "SUPER_ADMIN"
export function isAdmin(role?: string) {
  return role === "ADMIN" || role === "SUPER_ADMIN";
}