import { useGetMeUser } from "@/entities/user/hook/useGetMeUser";
import { m } from "motion/react";

export const UserProfile = () => {
  const { user } = useGetMeUser();

  return (
    <div className="flex-1 min-w-0">
      <m.h2 className="text-xl font-bold text-gray-900 truncate">{user?.login || "Пользователь"}</m.h2>
      <m.div className="flex items-center gap-2 mt-1">
        <m.span
          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 capitalize"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          {user?.role || "Роль не указана"}
        </m.span>
      </m.div>
    </div>
  );
};
