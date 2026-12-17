/**
 * App-wide Constants
 *
 * Centralized location for magic numbers, default values, and string
 * identifiers used across the application. Import from here rather than
 * defining inline values in multiple files.
 */

// ─────────────────────────────────────────────
// Pagination Defaults
// ─────────────────────────────────────────────
export const DEFAULT_PAGE = 1;
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = ["10", "20", "50", "100"];

// ─────────────────────────────────────────────
// HTTP / API Status
// ─────────────────────────────────────────────
export const HTTP_STATUS = {
  OK: 200,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500,
  SESSION_EXPIRED: 302,
};

// ─────────────────────────────────────────────
// User Roles
// ─────────────────────────────────────────────
export const USER_ROLES = {
  DISTRIBUTOR: "DISTRIBUTOR",
  TRANSPORTER: "TRANSPORTER",
  VENDOR: "VENDOR",
  IT_SUPPORT: "IT SUPPORT",
};

// ─────────────────────────────────────────────
// Route Paths
// ─────────────────────────────────────────────
export const ROUTES = {
  LOGIN: "/auth/login-1",
  HOME: "/",
  RESET_PASSWORD: "/reset-password",
  DISTRIBUTOR_HOME: "/distributor/home",
  TRANSPORTER_HOME: "/transporter/home",
  VENDOR_HOME: "/vendor/home",
};

// ─────────────────────────────────────────────
// Cookie / Session
// ─────────────────────────────────────────────
/** Cookie max-age in seconds: 24 hours */
export const SESSION_COOKIE_MAX_AGE = 86400;
export const SESSION_COOKIE_NAME = "user_token";

// ─────────────────────────────────────────────
// Notification Durations (seconds)
// ─────────────────────────────────────────────
/** Short — for quick, low-priority confirmations */
export const NOTIF_DURATION_SHORT = 2;
/** Medium — for standard success/error notifications */
export const NOTIF_DURATION_MEDIUM = 3;
/** Long — for batch operations (uploads, bulk processes) */
export const NOTIF_DURATION_LONG = 4;

// ─────────────────────────────────────────────
// Brand Colors
// ─────────────────────────────────────────────
/** Primary brand accent (emerald green) */
export const BRAND_COLOR = "#1aac32";
/** Focus ring color used on form inputs (matches brand accent) */
export const BRAND_FOCUS_COLOR = "#1aac32";

// ─────────────────────────────────────────────
// UI Notification Message Templates
// ─────────────────────────────────────────────
export const NOTIF_MESSAGES = {
  // Generic
  SUCCESS: "Sukses",
  ERROR: "Error",

  // Klaim
  DELETE_LOG_SUCCESS: "Log Submit Berhasil Dihapus",
  DELETE_LOG_ERROR: "Log Submit Gagal Dihapus",
  UPDATE_STATUS_SUCCESS: "Status Klaim Berhasil Diperbarui",
  UPDATE_STATUS_ERROR: "Gagal Memperbarui Status Klaim",
  FETCH_CLAIMS_ERROR: "Gagal mengambil daftar klaim",
  REUPLOAD_KLAIM_SUCCESS: "Dokumen Klaim Berhasil Diunggah Ulang",
  REUPLOAD_KLAIM_ERROR: "Gagal Mengunggah Ulang Dokumen Klaim",

  // FKR
  REJECT_SUCCESS: "Reject Berhasil",
  REJECT_ERROR: "Reject Gagal",
  APPROVAL_UPDATE_SUCCESS: "Approval Berhasil Diperbarui",
  APPROVAL_UPDATE_ERROR: "Gagal Memperbarui Approval",
  FETCH_FKR_ERROR: "Gagal mengambil daftar FKR",
  FETCH_FKR_DETAIL_ERROR: "Gagal mengambil detail FKR",
  REUPLOAD_DOCUMENT_SUCCESS: "Re-Upload Dokumen Berhasil",
  REUPLOAD_DOCUMENT_ERROR: "Gagal Re-Upload Dokumen",
  UPLOAD_PEMUSNAHAN_SUCCESS: "Upload Pemusnahan Berhasil",
  UPLOAD_PEMUSNAHAN_ERROR: "Gagal Upload Pemusnahan",

  // CMO
  REPLACE_TEMPLATE_SUCCESS: "Template Berhasil Diganti",
  REPLACE_TEMPLATE_ERROR: "Gagal Mengganti Template",
  REGEN_C_ORDER_SUCCESS: "Regenerasi C-Order Berhasil",
  REGEN_C_ORDER_ERROR: "Gagal Regenerasi C-Order",
  REJECT_CMO_SUCCESS: "CMO Berhasil Direject",
  REJECT_CMO_ERROR: "Gagal Mereject CMO",
  KILL_CMO_SUCCESS: "CMO Berhasil Dimatikan",
  KILL_CMO_ERROR: "Gagal Mematikan CMO",
  PROCESS_SAP_CMO_SUCCESS: "Proses SAP CMO Berhasil",
  PROCESS_SAP_CMO_ERROR: "Gagal Memproses SAP CMO",
  PROCESS_SAP_C_ORDER_SUCCESS: "Sinkronisasi SAP C-Order Berhasil",
  PROCESS_SAP_C_ORDER_ERROR: "Gagal Sinkronisasi SAP C-Order",
  FETCH_SAP_CMO_ERROR: "Gagal Mengambil Daftar CMO SAP",

  // Submit Faktur
  FETCH_SUBMIT_FAKTUR_ERROR: "Gagal mengambil daftar Submit Faktur",
  UPDATE_SUBMIT_FAKTUR_SUCCESS: "Data Invoice Berhasil Diperbarui",
  UPDATE_SUBMIT_FAKTUR_ERROR: "Gagal Memperbarui Data Invoice",

  // Data Approval Direct Outlet
  FETCH_DATA_APPROVAL_DIRECT_OUTLET_ERROR:
    "Gagal mengambil daftar Data Approval Direct Outlet",
  FETCH_DATA_APPROVAL_DIRECT_OUTLET_DETAIL_ERROR:
    "Gagal mengambil detail Data Approval Direct Outlet",
  UPDATE_DATA_APPROVAL_DIRECT_OUTLET_SUCCESS: "NIK KAM Berhasil Diperbarui",
  UPDATE_DATA_APPROVAL_DIRECT_OUTLET_ERROR: "Gagal Memperbarui NIK KAM",

  // Partner Bank
  CREATE_PARTNER_BANK_SUCCESS: "Partner Bank Berhasil Ditambahkan",
  CREATE_PARTNER_BANK_ERROR: "Gagal Menambahkan Partner Bank",
  UPDATE_PARTNER_BANK_SUCCESS: "Partner Bank Berhasil Diperbarui",
  UPDATE_PARTNER_BANK_ERROR: "Gagal Memperbarui Partner Bank",
  DELETE_PARTNER_BANK_SUCCESS: "Partner Bank Berhasil Dihapus",
  DELETE_PARTNER_BANK_ERROR: "Gagal Menghapus Partner Bank",
  FETCH_PARTNER_BANK_ERROR: "Gagal mengambil daftar partner bank",
  FETCH_PARTNER_BANK_DETAIL_ERROR: "Gagal mengambil detail partner bank",

  // Proposal
  UPDATE_PROPOSAL_SUCCESS: "Data Proposal Berhasil Diperbarui",
  UPDATE_PROPOSAL_ERROR: "Gagal Memperbarui Data Proposal",
  DELEGASI_SUCCESS: "Delegasi Berhasil",
  DELEGASI_ERROR: "Delegasi Gagal",
  DELEGASI_APPROVER_SUCCESS: "Approver berhasil diperbarui",
  DELEGASI_APPROVER_ERROR: "Gagal memperbarui approver",
  EMAIL_RESEND_SUCCESS: (count) =>
    `Berhasil mengirim ulang email untuk ${count} proposal`,
  EMAIL_RESEND_ERROR: "Gagal Mengirim Ulang Email",
  UPLOAD_EMAIL_ERROR: "Upload Gagal",
  REVERSAL_SUCCESS: "Reversal Internasional Berhasil",
  REVERSAL_ERROR: "Gagal Memproses Reversal Internasional",
  UPLOAD_PROPOSAL_SAP_KLAIM_SUCCESS: "Upload Klaim Detail & Budget ID Berhasil",
  UPLOAD_PROPOSAL_SAP_KLAIM_ERROR: "Gagal Upload Klaim Detail & Budget ID",
  UPLOAD_PROPOSAL_SAP_IMPORT_SUCCESS: "Upload Proposal SAP Import Berhasil",
  UPLOAD_PROPOSAL_SAP_IMPORT_ERROR: "Gagal Upload Proposal SAP Import",
  UPLOAD_PROPOSAL_SAP_AMOUNT_SUCCESS: "Upload Proposal SAP Amount Berhasil",
  UPLOAD_PROPOSAL_SAP_AMOUNT_ERROR: "Gagal Upload Proposal SAP Amount",
  UPLOAD_PROPOSAL_SAP_BRAND_SUCCESS: "Update Brand Proposal From SAP Berhasil",
  UPLOAD_PROPOSAL_SAP_BRAND_ERROR: "Gagal Update Brand Proposal From SAP",
  UPLOAD_PROPOSAL_SAP_GL_ACCOUNT_SUCCESS: "Update GL Account Proposal From SAP Berhasil",
  UPLOAD_PROPOSAL_SAP_GL_ACCOUNT_ERROR: "Gagal Update GL Account Proposal From SAP",
  UPLOAD_PROPOSAL_SAP_END_DATE_SUCCESS: "Update End Date Proposal From SAP Berhasil",
  UPLOAD_PROPOSAL_SAP_END_DATE_ERROR: "Gagal Update End Date Proposal From SAP",
  FETCH_PROPOSAL_ERROR: "Gagal mengambil daftar proposal",
  FETCH_PROPOSAL_DETAIL_ERROR: "Gagal mengambil detail proposal",
  FETCH_PROPOSAL_FROM_SAP_ERROR: "Gagal mengambil daftar proposal from SAP",
  FETCH_PROPOSAL_FROM_SAP_BUDGET_ERROR: "Gagal mengambil data budget proposal from SAP",

  // Proposal SAP Mass Upload
  SAP_MASS_UPDATE_SUCCESS: "Mass Update Proposal dari SAP Berhasil",
  SAP_MASS_UPDATE_ERROR: "Gagal Mass Update Proposal dari SAP",
  SAP_MASS_UPDATE_DUPLICATE_WARNING: "Terdapat data WBS_NUMBER yang duplikat",
  SAP_MASS_UPDATE_NOT_FOUND_ERROR: "Terdapat data yang tidak ditemukan di sistem",

  // Delivery Order
  UPDATE_DO_SUCCESS: "Status Delivery Order Berhasil Diperbarui",
  UPDATE_DO_ERROR: "Gagal Memperbarui Status Delivery Order",
  UPLOAD_DO_SUCCESS: "Update Status Delivery Order dari Excel Berhasil",
  UPLOAD_DO_ERROR: "Gagal Upload Update Status Delivery Order",
  FETCH_DO_ERROR: "Gagal mengambil daftar Delivery Order",
  FETCH_DO_DETAIL_ERROR: "Gagal mengambil detail Delivery Order",
  FETCH_BUNDLE_READY_ERROR: "Gagal mengambil daftar Bundle Ready Invoice",
  FETCH_TRANSPORTER_ERROR: "Gagal mengambil daftar transporter",

  // Driver
  FETCH_DRIVER_ERROR: "Gagal mengambil daftar driver",
  UPDATE_DRIVER_TRANSPORTER_SUCCESS: "Transporter Driver Berhasil Diperbarui",
  UPDATE_DRIVER_TRANSPORTER_ERROR: "Gagal Memperbarui Transporter Driver",

  // Generic fallbacks
  GENERIC_SUCCESS: "Operasi berhasil",
  GENERIC_ERROR: "Terjadi kesalahan. Silakan coba lagi.",
  FETCH_ERROR: "Gagal mengambil data",
};

// ─────────────────────────────────────────────
// API Action Labels (for console tags)
// ─────────────────────────────────────────────
export const API_LABELS = {
  FKR: "[useFkr]",
  KLAIM: "[useKlaim]",
  PROPOSAL: "[useProposal]",
  PROPOSAL_FROM_SAP: "[useProposalFromSap]",
  CMO: "[useCmo]",
  PARTNER_BANK: "[usePartnerBank]",
  DATA_APPROVAL_DIRECT_OUTLET: "[useDataApprovalDirectOutlet]",
  DELIVERY_ORDER: "[useDeliveryOrder]",
};
