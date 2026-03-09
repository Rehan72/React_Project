export type Role = "SUPER_ADMIN" | "ADMIN" | "USER";

export type JwtUser = {
  id: string;
  email: string;
  role: Role;
};
