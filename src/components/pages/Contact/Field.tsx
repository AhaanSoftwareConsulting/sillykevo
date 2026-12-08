import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

interface BaseProps {
  id: string;
  label: string;
  required?: boolean;
  span?: string;
  textarea?: boolean;
}

type Props = BaseProps &
  (
    | ({ textarea: true } & TextareaHTMLAttributes<HTMLTextAreaElement>)
    | ({ textarea?: false } & InputHTMLAttributes<HTMLInputElement>)
  );

export default function Field({
  id,
  label,
  required,
  span = "col-span-6 md:col-span-3",
  textarea,
  ...rest
}: Props) {
  const commonClasses =
    "w-full rounded-2xl border border-white/15 bg-[#170f36]/80 px-4 py-3 text-sm text-white placeholder-white/30 transition-all duration-200 backdrop-blur-sm hover:border-gold/40 focus:border-[#fed700] focus:bg-[#1d1344] focus:outline-none focus:ring-2 focus:ring-[#fed700]/30";

  return (
    <div className={span}>
      <label
        htmlFor={id}
        className="mb-1.5 block font-display text-xs font-semibold uppercase tracking-[0.15em] text-[#d8d0f5]"
      >
        {label} {required && <span className="text-[#fed700]">*</span>}
      </label>

      {textarea ? (
        <textarea
          id={id}
          name={id}
          rows={3}
          required={required}
          className={`${commonClasses} resize-y`}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={id}
          name={id}
          required={required}
          className={commonClasses}
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
    </div>
  );
}