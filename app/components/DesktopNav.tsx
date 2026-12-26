import { Github, Linkedin } from "lucide-react";
import { FaXTwitter, FaBookOpen } from "react-icons/fa6";
import { CgFileDocument } from "react-icons/cg";
import { SiLeetcode } from "react-icons/si";
import Link from "next/link";
/* import { ThemeToggle } from "./ThemeToggle"; */

export default function DesktopNav() {
  return (
<nav className=" mt-5 hidden lg:flex w-fit flex-row items-center gap-7 rounded-3xl border border-gray-200 dark:border-zinc-700 bg-white/70 dark:bg-zinc-900/80 px-5 py-4 shadow-sm backdrop-blur-md transition-all hover:bg-white/90 dark:hover:bg-zinc-900 text-gray-400 dark:text-zinc-500">
  {/* <ThemeToggle /> */}

      <a href="https://github.com/sanjaysankar2030"
        target="_blank" rel="noopener noreferrer"
        className="hover:text-black dark:hover:text-white transition-colors hover:scale-110"
        title="GitHub">
        <Github className="h-5 w-5" />
      </a>

      <a href="https://linkedin.com/in/sankarsanjay"
        target="_blank" rel="noopener noreferrer"
        className="hover:text-black dark:hover:text-white transition-colors hover:scale-110"
        title="LinkedIn">
        <Linkedin className="h-5 w-5" />
      </a>

      <a href="https://x.com/tremblenull"
        target="_blank" rel="noopener noreferrer"
        className="hover:text-black dark:hover:text-white transition-colors hover:scale-110"
        title="Twitter/X">
        <FaXTwitter className="h-5 w-5" />
      </a>

      <a href="https://drive.google.com/file/d/1-YyJnq4rgp9Bb6zSc0tYplq6Lqb5Sxvf/view?usp=sharing"
        target="_blank" rel="noopener noreferrer"
        className="hover:text-black dark:hover:text-white transition-colors hover:scale-110"
        title="Resume">
        <CgFileDocument className="h-5 w-5" />
      </a>

      {/* <Link
	  href="/blog" title="Blog"
          className="hover:text-black dark:hover:text-white transition-colors hover:scale-110">
          <FaBookOpen className="h-5 w-5" />
	  </Link>
	*/}
      <Link
	href="/blog/"
	className="rounded-full px-3 py-1 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-black dark:text-gray-400 dark:hover:bg-zinc-800 dark:hover:text-white"
      >
          <FaBookOpen className="h-5 w-5" />
      </Link>

      <a href="https://neetcode.io/user/CoolWarg229"
        target="_blank" rel="noopener noreferrer"
        className="hover:text-black dark:hover:text-white transition-colors hover:scale-110"
        title="LeetCode">
        <SiLeetcode className="h-5 w-5" />
      </a>
    </nav>
  );
}
