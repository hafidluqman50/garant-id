import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function FormField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  helper,
}: {
  label: string;
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  placeholder?: string;
  type?: string;
  helper?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <Label className="text-xs font-semibold text-slate-600">{label}</Label>
      <Input value={value} onChange={onChange} placeholder={placeholder} type={type} />
      {helper ? <p className="text-xs text-slate-500">{helper}</p> : null}
    </div>
  );
}
