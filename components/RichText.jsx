import Link from "next/link";
import { Fragment } from "react";

/** Renders text containing [label](/href) links. */
export default function RichText({ text }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((p, i) => {
    const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? <Link key={i} href={m[2]}>{m[1]}</Link> : <Fragment key={i}>{p}</Fragment>;
  });
}
