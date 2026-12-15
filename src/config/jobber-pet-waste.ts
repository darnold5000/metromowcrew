/** Owner-supplied Jobber embedded work requests — do not change IDs or URLs without Barry. */

export const METRO_MOW_GENERAL_JOBBER = {
  clientHubId: "f0b6e001-bee5-4e4f-94d4-f523d28d5166-5446721",
  formUrl:
    "https://clienthub.getjobber.com/client_hubs/f0b6e001-bee5-4e4f-94d4-f523d28d5166/public/work_request/embedded_work_request_form?form_id=5446721",
} as const;

export const METRO_MOW_PET_WASTE_3X_JOBBER = {
  clientHubId: "f0b6e001-bee5-4e4f-94d4-f523d28d5166-5447691",
  formUrl:
    "https://clienthub.getjobber.com/client_hubs/f0b6e001-bee5-4e4f-94d4-f523d28d5166/public/work_request/embedded_work_request_form?form_id=5447691",
} as const;

export const METRO_MOW_WEEKLY_MOWING_JOBBER = {
  clientHubId: "f0b6e001-bee5-4e4f-94d4-f523d28d5166-5447812",
  formUrl:
    "https://clienthub.getjobber.com/client_hubs/f0b6e001-bee5-4e4f-94d4-f523d28d5166/public/work_request/embedded_work_request_form?form_id=5447812",
} as const;

export const METRO_MOW_PET_WASTE_2X_JOBBER = {
  clientHubId: "f0b6e001-bee5-4e4f-94d4-f523d28d5166-5447637",
  formUrl:
    "https://clienthub.getjobber.com/client_hubs/f0b6e001-bee5-4e4f-94d4-f523d28d5166/public/work_request/embedded_work_request_form?form_id=5447637",
} as const;

/** @deprecated Use plan-specific IDs; kept as 3× default for embed component defaults. */
export const METRO_MOW_PET_WASTE_JOBBER = METRO_MOW_PET_WASTE_3X_JOBBER;

export const JOBBER_WORK_REQUEST_EMBED_CSS =
  "https://d3ey4dbjkt2f6s.cloudfront.net/assets/external/work_request_embed.css";

export const JOBBER_WORK_REQUEST_EMBED_SCRIPT =
  "https://d3ey4dbjkt2f6s.cloudfront.net/assets/static_link/work_request_embed_snippet.js";

export const petWastePlans = [
  {
    visits: "3 visits per week",
    schedule: "Monday, Wednesday, Friday",
    price: "$45",
    formSectionId: "pet-waste-form-3x",
    jobber: METRO_MOW_PET_WASTE_3X_JOBBER,
  },
  {
    visits: "2 visits per week",
    schedule: "Tuesday, Thursday",
    price: "$35",
    formSectionId: "pet-waste-form-2x",
    jobber: METRO_MOW_PET_WASTE_2X_JOBBER,
  },
] as const;