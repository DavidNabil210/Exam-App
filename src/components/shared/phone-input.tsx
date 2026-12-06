import { cn } from "@/lib/utils";

type PhoneInputProps = React.ComponentProps<"input"> & {
  invalid?: boolean;
};

export function PhoneInput({ invalid, className, ...props }: PhoneInputProps) {
  return (
    <div
      className={cn(
        "flex h-11 items-center border border-gray-200 bg-white focus-within:border-blue-600",
        invalid && "border-red-600 focus-within:border-red-600",
        className
      )}
    >
      <span className="flex items-center gap-2 pl-3 pr-2 text-sm text-gray-800">
        <EgyptFlag />
        EG(+20)
      </span>
      <input
        type="tel"
        inputMode="numeric"
        placeholder="1012345678"
        autoComplete="tel-national"
        className="h-full flex-1 bg-transparent pr-3 text-sm text-gray-800 outline-none placeholder:text-gray-400"
        {...props}
      />
    </div>
  );
}

function EgyptFlag() {
  return (
    <span className="flex h-3 w-4.5 flex-col overflow-hidden border border-gray-200" aria-hidden>
      <span className="flex-1 bg-red-600" />
      <span className="flex-1 bg-white" />
      <span className="flex-1 bg-black" />
    </span>
  );
}