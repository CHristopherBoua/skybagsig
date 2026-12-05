"use client";

import ReactSelect, { type SingleValue } from "react-select";

export type SelectOption = { value: string; label: string };
export type SelectGroup = { label: string; options: SelectOption[] };

type SelectProps = {
  /** Also used as react-select instanceId, so server and client markup match. */
  inputId: string;
  options: SelectOption[] | SelectGroup[];
  /** Controlled value; omit it and pass defaultValue for an uncontrolled select. */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  isDisabled?: boolean;
  placeholder?: string;
};

const isGrouped = (options: SelectOption[] | SelectGroup[]): options is SelectGroup[] =>
  options.length > 0 && "options" in options[0];

function flatten(options: SelectOption[] | SelectGroup[]): SelectOption[] {
  return isGrouped(options) ? options.flatMap((g) => g.options) : options;
}

/** Themed react-select: dark inside #siteRoot; the light defaults are kept for reuse outside it (see .sbs-select in globals.css). */
export default function Select({ inputId, options, value, defaultValue, onChange, isDisabled, placeholder = "Sélectionner…" }: SelectProps) {
  const all = flatten(options);
  const find = (v?: string) => (v === undefined ? undefined : (all.find((o) => o.value === v) ?? null));

  return (
    <ReactSelect<SelectOption, false>
      instanceId={inputId}
      inputId={inputId}
      className="sbs-select"
      classNamePrefix="sbs-select"
      unstyled
      options={options}
      value={find(value)}
      defaultValue={find(defaultValue)}
      onChange={(opt: SingleValue<SelectOption>) => opt && onChange?.(opt.value)}
      isDisabled={isDisabled}
      isSearchable={all.length > 5}
      placeholder={placeholder}
      noOptionsMessage={() => "Aucun résultat"}
    />
  );
}
