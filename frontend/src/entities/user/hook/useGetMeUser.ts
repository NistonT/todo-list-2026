import type { RootState } from "@/app/store/store";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useGetMeQuery } from "../api";
import { changeAuth } from "../store/slice";

export const useGetMeUser = () => {
  const token = localStorage.getItem("token");

  const dispatch = useDispatch();
  const isAuth = useSelector((state: RootState) => state.user.isAuth);

  const { data: user, isLoading, error } = useGetMeQuery(undefined, { skip: !token });

  useEffect(() => {
    if (!isLoading) {
      dispatch(changeAuth(!!user && !!token ? true : false));
      console.log(`user: ${user}. auth: ${isAuth}`);
    }
  }, [dispatch, user, token, isLoading, isAuth]);

  return {
    user: user ?? null,
    isLoading,
    error,
    isAuth: isLoading ? !!token : isAuth,
  };
};
