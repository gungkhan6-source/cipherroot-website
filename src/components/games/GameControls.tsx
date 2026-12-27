import type { GameShowcaseContent } from "@/content/gameShowcases.content";

type Props = { groups: NonNullable<GameShowcaseContent["controls"]>["groups"] };

/** Keys, mouse, touch controls and key combinations of a game. */
export default function GameControls({ groups }: Props) {
  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-2">
      {groups.map((group) => (
        <div key={group.title} className={`rounded-2xl border border-line bg-card/70 p-6 ${group.wide ? "lg:col-span-2" : ""} ${group.touch ? "order-first lg:order-none" : ""}`}>
          <p className="text-lg font-semibold text-ink">{group.title}</p>
          <dl className={`mt-4 text-sm leading-6 ${group.wide ? "grid gap-x-12 gap-y-3 lg:grid-cols-2" : "space-y-3"}`}>
            {group.items.map((item) => (
              <div key={item.input} className="grid grid-cols-[9rem_1fr] gap-4">
                <dt className="font-semibold text-ink">{item.input}</dt>
                <dd className="text-ink-muted">{item.action}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
