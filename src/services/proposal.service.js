import { api } from "./api";
import { authFetch } from "@/utils/authFetch";

/**
 * Higher-order factory function to instantiate Proposal Support Services.
 * Allows custom API client injection for testing or isolation.
 *
 * @param {Object} apiInstance - Axios/lightweight fetch client wrapper
 * @returns {Object} Exposed service methods
 */
export const ProposalSupportServices = (apiInstance) => {
  /**
   * Fetch paginated and filtered list of Proposal entries
   * @param {Object} data - Search, pagination, and filter parameters
   */
  const getListProposal = (data) => apiInstance.get("proposal", data);

  /**
   * Fetch single Proposal entry detail
   * @param {string|number} id - Proposal ID parameter
   * @param {Object} query - Query parameters: m_user_id, employee_id
   */
  const getDetailProposal = (id, query) =>
    apiInstance.get(`proposal/${id}`, query);

  /**
   * Update dynamic proposal details (title, objective, background, mechanism, kpi, expired_date)
   * @param {Object} data - Update payload containing proposal_id and fields to modify
   */
  const updateProposalData = (data) =>
    apiInstance.patch(
      "support/proposal/update/update-data-header-proposal",
      data,
    );

  /**
   * Delegate/reassign a proposal approval step to a new user (employee).
   * @param {Object} data - Payload: { employee_id_new, proposal_approval_id }
   */
  const updateApprovalProposal = (data) =>
    apiInstance.put("support/proposal/update/approval-list", data);

  /**
   * Fetch list of available employees for proposal approval delegation.
   * @param {Object} [params] - Optional filters (e.g., { jabatan })
   */
  const getListUserApprovalProposal = (params) =>
    apiInstance.get("support/proposal/get/approval-list", params);

  /**
   * Upload Excel file to trigger send-ulang-email for batch proposals.
   * @param {File} file - Excel file selected by the user
   */
  const uploadSendEmailUlang = async (file) => {
    const formData = new FormData();
    formData.append("excel", file);
    return authFetch("POST", "support/proposal/upload/send-ulang-email", {
      body: formData,
    });
  };

  /**
   * Upload Excel file for Reversal Internasional batch processing.
   * @param {File} file - Excel file selected by the user
   */
  const uploadReversalInternasional = async (file) => {
    const formData = new FormData();
    formData.append("excel", file);
    return authFetch("POST", "support/proposal/upload/reversal-internasional", {
      body: formData,
    });
  };

  /**
   * Mass Update Proposal from SAP — Upload Excel file with update_type and parameter_where_type.
   * @param {File} file - Excel file selected by the user
   * @param {Object} meta - Upload metadata: { m_user_id, reason, update_type, parameter_where_type }
   */
  const massUpdateProposalFromSap = async (file, meta) => {
    const formData = new FormData();
    formData.append("excel", file);
    formData.append("m_user_id", meta.m_user_id);
    formData.append("reason", meta.reason);
    formData.append("update_type", meta.update_type);
    formData.append("parameter_where_type", meta.parameter_where_type);
    return authFetch(
      "PUT",
      "support/proposal/upload/update-proposal-from-sap",
      { body: formData },
    );
  };

  /**
   * Fetch Proposal budget summary from SAP.
   * GET /support/proposal/get/proposal-from-sap/budget
   *
   * @param {Object} params
   * @param {string} params.kodeEpropSap - SAP E-Proposal code (e.g. "L/007109/MT/11/26")
   *
   * Returns: { total_nominal_budget, total_tolerance, total_klaim_eprop, sisa_budget }
   */
  const getProposalFromSapBudget = (params) =>
    apiInstance.get("support/proposal/get/proposal-from-sap/budget", params);

  /**
   * Upload Update Proposal From SAP — Klaim Detail and Budget ID.
   * PUT /support/proposal/upload/update-proposal-from-sap/klaim-detail-and-budget-id
   *
   * @param {Object} payload - { m_user_id, excel: File, kode_proses }
   */
  const uploadProposalSapKlaimDetail = ({ m_user_id, excel, kode_proses }) => {
    const formData = new FormData();
    formData.append("m_user_id", m_user_id);
    formData.append("kode_proses", kode_proses);
    formData.append("excel", excel);
    return authFetch(
      "PUT",
      "support/proposal/upload/update-proposal-from-sap/klaim-detail-and-budget-id",
      { body: formData },
    );
  };

  /**
   * Upload Proposal From SAP — Import.
   * PUT /support/proposal/upload/update-proposal-from-sap/import
   *
   * @param {Object} payload - { m_user_id, excel: File, kode_proses }
   */
  const uploadProposalSapImport = ({ m_user_id, excel, kode_proses }) => {
    const formData = new FormData();
    formData.append("m_user_id", m_user_id);
    formData.append("excel", excel);
    formData.append("kode_proses", kode_proses);
    return authFetch(
      "PUT",
      "support/proposal/upload/update-proposal-from-sap/import",
      { body: formData },
    );
  };

  /**
   * Upload Proposal From SAP — Amount.
   * PUT /support/proposal/upload/update-proposal-from-sap/amount
   *
   * @param {Object} payload - { m_user_id, excel: File, kode_proses }
   */
  const uploadProposalSapAmount = ({ m_user_id, excel, kode_proses }) => {
    const formData = new FormData();
    formData.append("m_user_id", m_user_id);
    formData.append("kode_proses", kode_proses);
    formData.append("excel", excel);
    return authFetch(
      "PUT",
      "support/proposal/upload/update-proposal-from-sap/amount",
      { body: formData },
    );
  };

  /**
   * Fetch paginated list of Proposal From SAP rows (tabel `proposal_from_sap`).
   * GET /support/proposal/get/proposal-from-sap/
   *
   * @param {Object} params - { page, limit, search, brand, budget_year, isactive, kode_proses }
   *   - `search` mencocokkan reference_no_wbs_number / kode_eprop_sap / brand / customer_name
   *   - `kode_proses` difilter ke kolom `keterangan_perubahan`
   */
  const getListProposalFromSap = (params) =>
    apiInstance.get("support/proposal/get/proposal-from-sap", params);

  /**
   * Upload Update Brand Proposal From SAP — kolom A = Nomor WBS, kolom B = Brand.
   * PUT /support/proposal/upload/update-proposal-from-sap/brand/by-wbs
   *
   * @param {Object} payload - { m_user_id, excel: File, kode_proses }
   */
  const updateBrandProposalFromSap = ({ m_user_id, excel, kode_proses }) => {
    const formData = new FormData();
    formData.append("m_user_id", m_user_id);
    formData.append("kode_proses", kode_proses);
    formData.append("excel", excel);
    return authFetch(
      "PUT",
      "support/proposal/upload/update-proposal-from-sap/brand/by-wbs",
      { body: formData },
    );
  };

  /**
   * Upload Update GL Account Proposal From SAP.
   * PUT /support/proposal/upload/update-proposal-from-sap/gl_account
   *
   * @param {Object} payload - { m_user_id, excel: File, kode_proses }
   */
  const uploadProposalSapGlAccount = ({ m_user_id, excel, kode_proses }) => {
    const formData = new FormData();
    formData.append("m_user_id", m_user_id);
    formData.append("kode_proses", kode_proses);
    formData.append("excel", excel);
    return authFetch(
      "PUT",
      "support/proposal/upload/update-proposal-from-sap/gl_account",
      { body: formData },
    );
  };

  /**
   * Upload Update End Date Proposal From SAP.
   * PUT /support/proposal/upload/update-proposal-from-sap/end_date-claim
   *
   * @param {Object} payload - { m_user_id, excel: File, kode_proses }
   */
  const uploadProposalSapEndDate = ({ m_user_id, excel, kode_proses }) => {
    const formData = new FormData();
    formData.append("m_user_id", m_user_id);
    formData.append("kode_proses", kode_proses);
    formData.append("excel", excel);
    return authFetch(
      "PUT",
      "support/proposal/upload/update-proposal-from-sap/end_date-claim",
      { body: formData },
    );
  };

  return {
    getListProposal,
    getDetailProposal,
    updateProposalData,
    updateApprovalProposal,
    getListUserApprovalProposal,
    uploadSendEmailUlang,
    uploadReversalInternasional,
    massUpdateProposalFromSap,
    getProposalFromSapBudget,
    uploadProposalSapKlaimDetail,
    uploadProposalSapImport,
    uploadProposalSapAmount,
    getListProposalFromSap,
    updateBrandProposalFromSap,
    uploadProposalSapGlAccount,
    uploadProposalSapEndDate,
  };
};

/**
 * Pre-configured singleton instance of Proposal Support Services
 * bound to standard authorized client api instance.
 */
export const proposalService = ProposalSupportServices(api);
