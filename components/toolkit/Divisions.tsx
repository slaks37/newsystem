"use client";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Compass,
  Search,
  Package,
  Megaphone,
  Image as Artwork,
  Handshake,
  Truck,
  Calculator,
} from "lucide-react";
import type { Agent } from "@/lib/data/agents";
const icons = [
  Compass,
  Search,
  Package,
  Megaphone,
  Artwork,
  Handshake,
  Truck,
  Calculator,
];
export function Divisions({
  items,
}: {
  items: Pick<Agent, "name" | "slug" | "opc">[];
}) {
  const [track, choose] = useState("All");
  const available = items.filter(
    (a) => track === "All" || !a.opc?.track || a.opc.track === track,
  );
  const groups = Array.from(new Set(items.map((a) => a.opc!.division)));
  return (
    <>
      <div className="ns-filter ns-tracks">
        <div>
          {["All", "A", "B"].map((t) => (
            <button
              key={t}
              aria-pressed={track === t}
              onClick={() => choose(t)}
            >
              {t === "All" ? "All skills" : "Track " + t}
            </button>
          ))}
          <span role="status">{available.length} skills</span>
        </div>
      </div>
      <div className="ns-divisions">
        {groups.map((group, i) => {
          const Icon = icons[i%icons.length];
          return (
            <section key={group}>
              <h2>
                <Icon />
                {group}
              </h2>
              {available
                .filter((a) => a.opc!.division === group)
                .map((a) => (
                  <Link
                    key={a.slug}
                    prefetch={false}
                    href={"/ai-agents-toolkit/" + a.slug}
                  >
                    <span>
                      {a.name} {a.opc?.track && <b>({a.opc.track})</b>}
                    </span>
                    <ArrowUpRight size={16} />
                  </Link>
                ))}
            </section>
          );
        })}
      </div>
    </>
  );
}
