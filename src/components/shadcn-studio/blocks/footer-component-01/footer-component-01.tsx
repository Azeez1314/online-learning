import {
  FacebookIcon,
  InstagramIcon,
  TwitterIcon,
  YoutubeIcon,
} from "lucide-react";

import { Separator } from "@/components/ui/separator";

import Logo from "@/components/shadcn-studio/logo";
import Link from "next/link";

const Footer = () => {
  return (
    <footer>
      <div className="h-6"></div>
      <Separator />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 max-md:flex-col sm:px-6 sm:py-6 md:gap-6 md:py-8">
        <a href="#">
          <div className="flex items-center gap-3">
            {/* <Logo className='gap-3' /> */}
            <div className="h-7 w-7 rounded-md bg-blue-600"></div>
            <Link
              href="/"
              className="font-bold text-xl tracking-tight text-gray-900"
            >
              Online Learning
            </Link>
          </div>
        </a>

        <div className="flex items-center gap-5 whitespace-nowrap">
          <a href="#">Dashboard</a>
          <a href="#">Courses</a>
          <a href="#">Messages</a>
          <a href="#">Resources</a>
        </div>

        <div className="flex items-center gap-4">
          <a href="#">
            <FacebookIcon className="size-5" />
          </a>
          <a href="#">
            <InstagramIcon className="size-5" />
          </a>
          <a href="#">
            <TwitterIcon className="size-5" />
          </a>
          <a href="#">
            <YoutubeIcon className="size-5" />
          </a>
        </div>
      </div>

      <Separator />

      <div className="mx-auto flex max-w-7xl justify-center px-4 py-8 sm:px-6">
        <p className="text-center font-medium text-balance">
          {`©${new Date().getFullYear()}`} <a href="#">Online Learning</a>, Made
          with ❤️ by{" "}
          <a
            href="https://www.nanocrafts.xyz"
            className="underline decoration-solid"
          >
            Nanocrafts
          </a>
          .
        </p>
      </div>
    </footer>
  );
};

export default Footer;
