export const TOOLKIT_PATH = "/wiki/salon-toolkit";
export const COST_PATH = `${TOOLKIT_PATH}/opening-cost`;
export const PLAN_PATH = `${TOOLKIT_PATH}/nail-salon-plan`;
export const PREMISES_PATH = `${TOOLKIT_PATH}/premises`;
export const TEMPLATES_PATH = `${TOOLKIT_PATH}/templates`;
export const SUPPLIERS_PATH = `${TOOLKIT_PATH}/suppliers`;
export const CHECKLIST_PATHS = {
  FI: `${TOOLKIT_PATH}/checklist-finland`,
  DE: `${TOOLKIT_PATH}/checklist-germany`,
  GB: `${TOOLKIT_PATH}/checklist-uk`,
  PL: `${TOOLKIT_PATH}/checklist-poland`,
  CZ: `${TOOLKIT_PATH}/checklist-czech-republic`,
  VN: `${TOOLKIT_PATH}/checklist-vietnam`,
} as const;
/** Every fixed toolkit page, for the sitemap. */
export const TOOLKIT_PAGES = [TOOLKIT_PATH, PLAN_PATH, COST_PATH, PREMISES_PATH, TEMPLATES_PATH, SUPPLIERS_PATH, ...Object.values(CHECKLIST_PATHS)];
/** The day the rules and the files were last checked. */
export const TOOLKIT_CHECKED = "2026-12-23";
/** The texts exist in vi, en and fi; every other language reads English. */
export type ToolkitLang = "vi" | "en" | "fi";
export const toolkitLang = (locale: string): ToolkitLang => (locale === "vi" || locale === "fi" ? locale : "en");
/** The toolkit page that belongs in a wiki article, by lesson slug. */
export const TOOLKIT_FOR_LESSON: Record<string, "cost" | "templates" | "checklists"> = {
  "mo-tiem-can-bao-nhieu-tien": "cost",
  "gia-tiem-moi": "cost",
  "vay-tien-mo-tiem": "cost",
  "lam-tho-hay-mo-tiem": "cost",
  "loi-nhuan-mot-bo-mong": "cost",
  "hop-dong-thue-mat-bang": "templates",
  "luong-an-chia-thue-ghe": "templates",
  "kho-hang": "templates",
  "tach-tien-tiem-tien-nha": "templates",
  "sang-lai-tiem-cu": "templates",
  "thue-tiem-nail-chuan-bi": "checklists",
  "chon-mat-bang-mo-tiem": "checklists",
  "ngay-khai-truong": "checklists",
};
