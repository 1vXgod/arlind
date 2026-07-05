/**
 * A blinking block cursor. Rendered inline wherever the "live" edge
 * of the terminal is — either at the end of a typing animation or
 * right after the input field.
 */
export default function Cursor() {
  return <span className="cursor-block" aria-hidden="true" />;
}
