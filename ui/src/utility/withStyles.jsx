import { withStyles as tssWithStyles } from "tss-react/mui";

/**
 * Drop-in replacement for the removed `withStyles` HOC of `@mui/styles`
 * (JSS, not compatible with React 19 / MUI >= 7). Styles are generated with
 * Emotion through tss-react and passed to the wrapped component as `classes`.
 *
 * Usage stays the same as before: `withStyles((theme) => ({ ... }))(Component)`.
 */
export const withStyles = (styles) => (Component) =>
  tssWithStyles(Component, (theme, props) =>
    typeof styles === "function" ? styles(theme, props) : styles
  );
