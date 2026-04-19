export type RichTextSource =
  | { type: "path"; path: string }
  | { type: "widget"; id: string; field: "body" | "title" };
