import { Switch } from "@headlessui/react";

function Toggle({ label, enabled, onChange }) {
  return (
    <div className="flex items-center gap-x-2">
      <label>{label}</label>
      <Switch
        checked={enabled}
        onChange={onChange}
        className={`${
          enabled ? "bg-primary-900" : "bg-seconday-200"
        } relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none`}
      >
        <span
          className={`${
            enabled ? "-translate-x-6" : "-translate-x-1"
          } inline-block h-4 w-4 transform rounded-full bg-seconday-0 transition-transform`}
        />
      </Switch>
    </div>
  );
}

export default Toggle;
