import { useSelector } from "react-redux";

export type AuthUser = {
  name?: string;
  email?: string;
};

export const useAuth = () => {
  const { token, isLoggedIn, user, role_id } = useSelector(
    (state: any) => state.auth
  );

  return {
    isLoggedIn,
    token,
    user,
    role_id,
    isAdmin: role_id === 1,
  };
};
