import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Raute from "@/components/Raute";

type StartLinkProps = { to: string; title: string; text: string; color?: string };

const StartLink = ({ to, title, text, color }: StartLinkProps) => (
  <Link
    to={to}
    className="group flex items-center gap-5 border-b border-haus-balken py-5 transition-colors hover:bg-haus-balken/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-haus-lampe"
  >
    <Raute color={color} />
    <span className="flex-1">
      <span className="block text-xl font-bold leading-snug">{title}</span>
      <span className="mt-0.5 block text-haus-matt">{text}</span>
    </span>
    <ArrowRight
      className="h-5 w-5 flex-shrink-0 text-haus-lampe transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
      aria-hidden="true"
    />
  </Link>
);

export default StartLink;
