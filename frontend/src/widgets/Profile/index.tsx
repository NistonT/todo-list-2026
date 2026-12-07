import { useGetMeUser } from "@/entities/user/hook/useGetMeUser";
import { useEffect } from "react";

export const Profile = () => {
  const { user, isAuth } = useGetMeUser();

  useEffect(() => {
    console.log(user, isAuth);
  }, [user, isAuth]);

  return <>Profile</>;
};
