import { LogoHeader } from "@/shared/ui";
import { m } from "motion/react";
import { AuthLinks } from "./ui";

export const Header = () => {
  return (
    <m.header
      className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <m.div className="container mx-auto px-5 py-4 flex flex-wrap items-center justify-between" initial="hidden" animate="visible">
        <m.div>
          <LogoHeader />
        </m.div>

        <AuthLinks />
      </m.div>
    </m.header>
  );
};
