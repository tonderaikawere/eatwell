import Link from "next/link";

const NavLink = ({ href, title, isActive }) => {
  return (
    <Link
      href={href}
      className={`block py-2 pl-3 pr-4 sm:text-xl xl:text-sm rounded md:p-0 transition-all duration-300 ${
        isActive
          ? "text-orange-500 border-b-2 border-orange-500 pb-1"
          : "text-[#ADB7BE] hover:text-white"
      }`}
    >
      {title}
    </Link>
  );
};

export default NavLink;
