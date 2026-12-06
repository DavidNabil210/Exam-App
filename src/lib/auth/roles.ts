// The backend roles are "USER", "ADMIN" and "SUPER_ADMIN"
export function isAdmin(role?: string) {
  return role === "ADMIN" || role === "SUPER_ADMIN";
}
// Only SUPER_ADMIN can toggle "immutable" and clear audit logs
export function isSuperAdmin(role?: string) {
  return role === "SUPER_ADMIN";
}