type TextFieldProps = {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
};

const TextField = ({
  label,
  placeholder,
  value,
  onChange,
  error,
}: TextFieldProps) => {
  return (
    <div>
      <label>
        <span className="block mb-1 text-foreground-muted text-sm">
          {label}
        </span>
        <input
          placeholder={placeholder}
          className={`w-full h-11 border bg-surface px-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-(--corner-md) ${error ? "border-danger" : "border-stroke"}`}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={!!error}
        />
      </label>
      {error && <p className="text-sm text-danger">{error}</p>}
    </div>
  );
};

export default TextField;
