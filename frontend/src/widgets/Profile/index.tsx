import { User } from "lucide-react";
import { m } from "motion/react";
import { LinkBack, UserProfile } from "./ui";

export const Profile = () => {
  return (
    <>
      <LinkBack />
      <m.div
        className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm flex items-center gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <m.div
          className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center shrink-0"
          whileHover={{
            scale: 1.1,
            rotate: 5,
            backgroundColor: "rgb(224 231 255)",
          }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
        >
          <User className="w-8 h-8 text-gray-600" />
        </m.div>

        <UserProfile />
      </m.div>
    </>
  );
};
