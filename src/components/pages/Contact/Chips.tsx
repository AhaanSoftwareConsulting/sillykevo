import { useState } from "react";

interface Props {
  legend: string;
  name: string;
  options: string[];
  multiple?: boolean;
}

export default function Chips({ legend, name, options, multiple = false }: Props) {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (opt: string) => {
    if (multiple) {
      setSelected((prev) =>
        prev.includes(opt) ? prev.filter((o) => o !== opt) : [...prev, opt]
      );
    } else {
      setSelected((prev) => (prev.includes(opt) ? [] : [opt]));
    }
  };

  return (
    <fieldset className="col-span-6">
      <legend className="mb-2.5 font-display text-xs font-semibold uppercase tracking-[0.15em] text-[#d8d0f5]">
        {legend}
      </legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((opt) => {
          const isSelected = selected.includes(opt);
          return (
            <label
              key={opt}
              className={`cursor-pointer rounded-full border px-4 py-2 font-display text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                isSelected
                  ? "border-[#fed700] bg-gradient-to-r from-[#fed700] to-[#f59e0b] text-[#100b24] shadow-[0_0_12px_rgba(254,215,0,0.45)]"
                  : "border-white/15 bg-white/5 text-[#c3bdd8] hover:border-cyan/50 hover:bg-white/10 hover:text-white"
              }`}
            >
              <input
                type={multiple ? "checkbox" : "radio"}
                name={name}
                value={opt}
                checked={isSelected}
                onChange={() => toggle(opt)}
                className="sr-only"
              />
              {opt}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}