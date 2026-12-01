import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const yaml = require("js-yaml");

type NavigationItem = string | {
  type: string;
  module?: string;
  items?: NavigationItem[];
  [key: string]: unknown;
};
type EndpointGroup = {
  type: "category";
  label: string;
  link: { type: "doc"; id: string };
  items: NavigationItem[];
};

const endpointGroups: EndpointGroup[] = JSON.parse(
  readFileSync(join(__dirname, ".generated/endpoint-sidebar.json"), "utf8"),
);
const modules = new Map(endpointGroups.map((group) => [
  group.link.id.replace(/^open-api\//, ""), group,
]));

function resolveItems(items: NavigationItem[]): NavigationItem[] {
  if (!Array.isArray(items)) throw new Error("docs/sidebars.yaml: items must be a list");
  return items.map((item) => {
    if (typeof item === "string") return item;
    if (!item || typeof item !== "object" || typeof item.type !== "string") {
      throw new Error("docs/sidebars.yaml: expected a document ID or a typed sidebar entry");
    }
    if (item.type === "api") {
      const { module, type, ...overrides } = item;
      const group = modules.get(module || "");
      if (!group) throw new Error(`docs/sidebars.yaml: unknown API module ${module}`);
      return {
        ...group,
        ...overrides,
        items: resolveItems(item.items === undefined ? group.items : item.items),
      };
    }
    return item.items === undefined ? item : { ...item, items: resolveItems(item.items) };
  });
}

const navigation = yaml.load(readFileSync(join(__dirname, "docs/sidebars.yaml"), "utf8"));
if (!navigation || typeof navigation !== "object" || Array.isArray(navigation)) {
  throw new Error("docs/sidebars.yaml: expected a mapping of sidebar names to lists");
}
const sidebars = Object.fromEntries(
  Object.entries(navigation).map(([name, items]) => [name, resolveItems(items as NavigationItem[])]),
) as SidebarsConfig;

export default sidebars;
