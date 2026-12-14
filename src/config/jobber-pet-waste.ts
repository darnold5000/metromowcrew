/** Owner-supplied Jobber embedded work requests — do not change IDs or URLs without Barry. */

export const METRO_MOW_GENERAL_JOBBER = {
  clientHubId: "f0b6e001-bee5-4e4f-94d4-f523d28d5166-5446721",
  formUrl:
    "https://clienthub.getjobber.com/client_hubs/f0b6e001-bee5-4e4f-94d4-f523d28d5166/public/work_request/embedded_work_request_form?form_id=5446721",
} as const;

export const METRO_MOW_PET_WASTE_JOBBER = {
  clientHubId: "f0b6e001-bee5-4e4f-94d4-f523d28d5166-630416",
  formUrl:
    "https://clienthub.getjobber.com/client_hubs/f0b6e001-bee5-4e4f-94d4-f523d28d5166/public/work_request/embedded_work_request_form?form_id=630416",
} as const;

export const JOBBER_WORK_REQUEST_EMBED_CSS =
  "https://d3ey4dbjkt2f6s.cloudfront.net/assets/external/work_request_embed.css";

export const JOBBER_WORK_REQUEST_EMBED_SCRIPT =
  "https://d3ey4dbjkt2f6s.cloudfront.net/assets/static_link/work_request_embed_snippet.js";

export const petWastePlans = [
  {
    visits: "3 visits per week",
    schedule: "Monday, Wednesday, Friday",
    price: "$45",
  },
  {
    visits: "2 visits per week",
    schedule: "Tuesday, Thursday",
    price: "$35",
  },
] as const;