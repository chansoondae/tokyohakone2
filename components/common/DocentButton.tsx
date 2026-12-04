import { Headphones } from "lucide-react";

interface Props {
  url: string;
}

export function DocentButton({ url }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2.5 min-h-11
                 text-sm font-semibold text-white active:scale-95 transition"
    >
      <Headphones className="h-4 w-4" />
      오디오 도슨트
    </a>
  );
}
