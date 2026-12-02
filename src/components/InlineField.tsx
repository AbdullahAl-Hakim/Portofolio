type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
  maxLength?: number;
  autoComplete?: string;
};

/**
 * Kolom isian yang duduk di tengah kalimat dan melebar mengikuti isinya.
 * Span tak terlihat menentukan lebar; input ditumpuk di sel grid yang sama.
 */
export function InlineField({ value, onChange, placeholder, label, maxLength = 24, autoComplete = "off" }: Props) {
  return (
    <span className="relative inline-block max-w-full align-baseline">
      <span aria-hidden className="invisible whitespace-pre px-[0.15em]">
        {value || placeholder}
      </span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") e.currentTarget.blur();
        }}
        placeholder={placeholder}
        aria-label={label}
        maxLength={maxLength}
        autoComplete={autoComplete}
        autoCapitalize="words"
        spellCheck={false}
        enterKeyHint="done"
        data-cursor="ketik di sini"
        className="absolute inset-0 h-full w-full min-w-0 isian rounded-none px-[0.15em] text-inherit placeholder:text-soft placeholder:opacity-100"
      />
    </span>
  );
}
