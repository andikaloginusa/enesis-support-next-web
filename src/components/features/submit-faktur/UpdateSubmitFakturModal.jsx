"use client";

import React, { useEffect, useMemo, useState } from "react";
import dayjs from "dayjs";
import { Alert, DatePicker, Form, Input, Modal, Select, Typography } from "antd";
import { CalendarOutlined, EditOutlined } from "@ant-design/icons";
import { InfoField } from "@/components/ui";
import {
  SUBMIT_FAKTUR_ALL_STATUS_OPTIONS,
  SUBMIT_FAKTUR_PAYMENT_TERM_OPTIONS,
  getSubmitFakturStatusLabel,
  isRejectStatus,
} from "@/config/submitFakturConfig";

const { Text } = Typography;

const DATE_FORMAT = "YYYY-MM-DD";
const READABLE_DATE_FORMAT = "DD MMMM YYYY";

const formatReadableDate = (value) => {
  if (!value) return "-";
  const parsed = dayjs.isDayjs(value) ? value : dayjs(String(value).slice(0, 10));
  return parsed.isValid() ? parsed.format(READABLE_DATE_FORMAT) : "-";
};

const isNullOrEmpty = (value) =>
  value === null || value === undefined || value === "";

/**
 * Normalisasi nilai tanggal dari backend (ISO string / Date) menjadi
 * "YYYY-MM-DD" supaya bisa dibandingkan dengan hasil DatePicker.
 */
const toDateString = (value) => {
  if (!value) return "";
  if (dayjs.isDayjs(value)) return value.format(DATE_FORMAT);
  if (typeof value === "string") return value.slice(0, 10);
  if (value instanceof Date) return dayjs(value).format(DATE_FORMAT);
  return "";
};

/**
 * Ubah nilai tanggal backend menjadi objek dayjs untuk DatePicker.
 *
 * antd v6 sudah menghapus `valueFormat`, jadi DatePicker hanya menerima
 * objek dayjs — string akan membuat picker gagal saat memvalidasi tanggal.
 */
const toDayjs = (value) => {
  const text = toDateString(value);
  if (!text) return null;
  const parsed = dayjs(text);
  return parsed.isValid() ? parsed : null;
};

/**
 * UpdateSubmitFakturModal — Perbarui data invoice Submit Faktur.
 *
 * Backend (`SubmitFakturSupportController.updateInvoice`) hanya mengubah
 * field yang dikirim, minimal satu field wajib, dan `kode_status` hanya boleh
 * dikirim bersamaan dengan `status`.
 *
 * @param {Object}   props
 * @param {boolean}  props.open
 * @param {Object}   props.invoice - Baris tabel yang dipilih
 * @param {Function} props.onCancel
 * @param {Function} props.onSubmit - Callback dengan payload update
 * @param {boolean}  props.confirmLoading
 * @param {string}   props.errorDetails - Pesan error dari server (ditampilkan inline)
 */
export function UpdateSubmitFakturModal({
  open,
  invoice,
  onCancel,
  onSubmit,
  confirmLoading = false,
  errorDetails = "",
}) {
  const [form] = Form.useForm();
  const [selectedStatus, setSelectedStatus] = useState(null);
  const watchedPaymentTerm = Form.useWatch("payment_term", form);
  const row = useMemo(() => invoice || {}, [invoice]);

  const isReject = isRejectStatus(selectedStatus);

  const disabledFields = useMemo(
    () => ({
      nomor_invoice: isNullOrEmpty(row.nomor_invoice),
      status: isNullOrEmpty(row.kode_status),
      tanggal_invoice: isNullOrEmpty(row.tanggal_invoice),
      tanggal_faktur: isNullOrEmpty(row.tanggal_faktur),
      payment_term: isNullOrEmpty(row.payment_term),
    }),
    [row]
  );

  const baselineDateRaw = row.baseline_date ?? row.base_line_date ?? null;

  const currentPaymentTermMeta = useMemo(
    () =>
      SUBMIT_FAKTUR_PAYMENT_TERM_OPTIONS.find(
        (item) => item.value === row.payment_term
      ) ?? null,
    [row.payment_term]
  );

  const selectedPaymentTermMeta = useMemo(
    () =>
      SUBMIT_FAKTUR_PAYMENT_TERM_OPTIONS.find(
        (item) => item.value === watchedPaymentTerm
      ) ?? null,
    [watchedPaymentTerm]
  );

  const planPaymentDisplay = useMemo(() => {
    const rawPlan = row.plan_payment_date;
    if (rawPlan !== undefined && rawPlan !== null && rawPlan !== "") {
      if (!Number.isNaN(Number(rawPlan))) {
        return `${Number(rawPlan)} Hari`;
      }
      return String(rawPlan);
    }
    if (currentPaymentTermMeta) {
      return `${currentPaymentTermMeta.days} Hari (${currentPaymentTermMeta.value})`;
    }
    return "-";
  }, [row.plan_payment_date, currentPaymentTermMeta]);

  const projectedEstimatedDate = useMemo(() => {
    if (!baselineDateRaw || !selectedPaymentTermMeta) return null;
    if (watchedPaymentTerm === (row.payment_term || undefined)) return null;
    const base = toDayjs(baselineDateRaw);
    if (!base) return null;
    return base.add(selectedPaymentTermMeta.days, "day").format(DATE_FORMAT);
  }, [baselineDateRaw, selectedPaymentTermMeta, watchedPaymentTerm, row.payment_term]);

  const simulatedEstimatedDate = useMemo(() => {
    const base = toDayjs(baselineDateRaw);
    if (!base || !selectedPaymentTermMeta) {
      return row.estimated_date ? formatReadableDate(row.estimated_date) : "-";
    }
    return base
      .add(selectedPaymentTermMeta.days, "day")
      .format(READABLE_DATE_FORMAT);
  }, [baselineDateRaw, selectedPaymentTermMeta, row.estimated_date]);

  const simulationExtraText = useMemo(() => {
    const base = toDayjs(baselineDateRaw);
    if (!base) {
      return "Baseline date belum tersedia untuk menghitung simulasi.";
    }
    if (!selectedPaymentTermMeta) {
      return "Pilih Payment Term untuk melihat simulasi tanggal bayar.";
    }
    return `${base.format(READABLE_DATE_FORMAT)} + ${selectedPaymentTermMeta.days} hari (${selectedPaymentTermMeta.value})`;
  }, [baselineDateRaw, selectedPaymentTermMeta]);

  useEffect(() => {
    // Form hanya terhubung saat modal terbuka (`destroyOnHidden`), jadi form
    // tidak boleh disentuh saat modal tertutup.
    if (!open) {
      setSelectedStatus(null);
      return;
    }

    const currentStatus = row.kode_status || undefined;
    setSelectedStatus(currentStatus);
    form.resetFields();
    form.setFieldsValue({
      nomor_invoice: row.nomor_invoice || "",
      status: currentStatus,
      reason_reject: row.reason || undefined,
      tanggal_invoice: toDayjs(row.tanggal_invoice),
      tanggal_faktur: toDayjs(row.tanggal_faktur),
      payment_term: row.payment_term || undefined,
    });
  }, [open, form, row]);

  const statusOptions = useMemo(
    () =>
      SUBMIT_FAKTUR_ALL_STATUS_OPTIONS.map((item) => ({
        value: item.value,
        label: item.label,
      })),
    []
  );

  const paymentTermOptions = useMemo(
    () =>
      SUBMIT_FAKTUR_PAYMENT_TERM_OPTIONS.map((item) => ({
        value: item.value,
        label: item.label,
      })),
    []
  );

  // Nilai awal baris invoice — dipakai agar hanya field yang benar-benar
  // berubah yang dikirim ke backend.
  const initialValues = useMemo(
    () => ({
      nomor_invoice: (row.nomor_invoice || "").trim(),
      kode_status: row.kode_status || "",
      tanggal_invoice: toDateString(row.tanggal_invoice),
      tanggal_faktur: toDateString(row.tanggal_faktur),
      payment_term: row.payment_term || "",
    }),
    [row]
  );

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      const payload = {};

      const trimmedInvoiceNumber = values.nomor_invoice?.trim() || "";
      if (
        !disabledFields.nomor_invoice &&
        trimmedInvoiceNumber &&
        trimmedInvoiceNumber !== initialValues.nomor_invoice
      ) {
        payload.nomor_invoice = trimmedInvoiceNumber;
      }

      // `kode_status` hanya boleh dikirim bersamaan dengan `status`.
      const statusChanged =
        !disabledFields.status &&
        Boolean(values.status) &&
        values.status !== initialValues.kode_status;

      if (statusChanged) {
        const option = SUBMIT_FAKTUR_ALL_STATUS_OPTIONS.find(
          (item) => item.value === values.status,
        );
        payload.status = option?.label ?? values.status;
        payload.kode_status = values.status;

        // Alasan penolakan hanya disimpan backend bersamaan dengan perubahan
        // status (audit_submit_faktur).
        if (values.reason_reject) {
          payload.reason_reject = values.reason_reject;
        }
      }

      const invoiceDate = toDateString(values.tanggal_invoice);
      if (
        !disabledFields.tanggal_invoice &&
        invoiceDate &&
        invoiceDate !== initialValues.tanggal_invoice
      ) {
        payload.tanggal_invoice = invoiceDate;
      }

      const fakturDate = toDateString(values.tanggal_faktur);
      if (
        !disabledFields.tanggal_faktur &&
        fakturDate &&
        fakturDate !== initialValues.tanggal_faktur
      ) {
        payload.tanggal_faktur = fakturDate;
      }

      if (
        !disabledFields.payment_term &&
        values.payment_term &&
        values.payment_term !== initialValues.payment_term
      ) {
        payload.payment_term = values.payment_term;
      }

      if (Object.keys(payload).length === 0) {
        onSubmit?.({});
        return;
      }

      onSubmit?.(payload);
    } catch {
      /* validation errors surfaced inline by Ant Design */
    }
  };

  return (
    <Modal
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      confirmLoading={confirmLoading}
      okText="Simpan Perubahan"
      cancelText="Batal"
      title={
        <div className="flex items-center gap-2 pb-3 text-base font-bold border-b border-slate-100 text-slate-800">
          <EditOutlined className="text-blue-500" />
          <span>Update Submit Faktur</span>
        </div>
      }
      okButtonProps={{
        size: "large",
        className:
          "bg-emerald-600 hover:bg-emerald-700 border-emerald-700 rounded-lg font-medium",
      }}
      cancelButtonProps={{ size: "large", className: "rounded-lg" }}
      width={640}
      destroyOnHidden
      className="[&_.ant-modal-content]:rounded-xl"
    >
      <div className="py-4 space-y-5">
        {errorDetails ? (
          <Alert
            type="error"
            showIcon
            message={errorDetails}
            className="rounded-lg"
          />
        ) : null}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-4 rounded-xl bg-slate-50 border border-slate-200 px-4 py-3">
          <InfoField label="Nomor Invoice" value={row.nomor_invoice} mono />
          <InfoField label="Nomor PO" value={row.nomor_po} mono />
          <InfoField label="Nomor SAP" value={row.nomor_sap} mono />
          <InfoField
            label="Status Saat Ini"
            value={
              row.kode_status
                ? `${getSubmitFakturStatusLabel(row.kode_status)} (${row.kode_status})`
                : "-"
            }
            className="sm:col-span-2"
          />
          <InfoField
            label="Payment Term Saat Ini"
            value={
              row.payment_term
                ? `${row.payment_term}${
                    row.nama_payment_term ? ` - ${row.nama_payment_term}` : ""
                  }`
                : "-"
            }
            mono
          />
        </div>

        <div className="rounded-xl bg-blue-50/70 border border-blue-200/80 px-4 py-3.5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-800">
              <CalendarOutlined className="text-blue-600" />
              <span>Perhitungan Estimated Date</span>
            </div>
            <span className="text-[11px] font-medium text-blue-600 bg-blue-100/80 px-2 py-0.5 rounded-full">
              Baseline Date + Plan Payment Date
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2">
            <div className="rounded-lg bg-white border border-blue-100 px-3 py-2">
              <Text className="block text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Baseline Date
              </Text>
              <Text className="block text-sm font-semibold text-slate-800 mt-0.5">
                {baselineDateRaw ? formatReadableDate(baselineDateRaw) : "-"}
              </Text>
            </div>

            <div className="hidden sm:flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold text-sm">
              +
            </div>

            <div className="rounded-lg bg-white border border-blue-100 px-3 py-2">
              <Text className="block text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Plan Payment Date
              </Text>
              <Text className="block text-sm font-semibold text-slate-800 mt-0.5">
                {planPaymentDisplay}
              </Text>
            </div>

            <div className="hidden sm:flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 font-bold text-sm">
              =
            </div>

            <div className="rounded-lg bg-emerald-50/80 border border-emerald-200 px-3 py-2">
              <Text className="block text-[11px] font-semibold uppercase tracking-wide text-emerald-700">
                Estimated Date
              </Text>
              <Text className="block text-sm font-bold text-emerald-800 mt-0.5">
                {row.estimated_date ? formatReadableDate(row.estimated_date) : "-"}
              </Text>
              {projectedEstimatedDate ? (
                <Text className="block text-[11px] font-medium text-blue-600 mt-0.5">
                  Estimasi baru: {formatReadableDate(projectedEstimatedDate)}
                </Text>
              ) : null}
            </div>
          </div>

          <Text className="block text-xs text-slate-500">
            Estimated Date dihasilkan otomatis dari tanggal{" "}
            <span className="font-semibold text-slate-700">Baseline Date</span>{" "}
            ditambah{" "}
            <span className="font-semibold text-slate-700">
              Plan Payment Date
            </span>
            .
          </Text>
        </div>

        <Form form={form} layout="vertical" requiredMark={false}>
          <Form.Item
            name="nomor_invoice"
            label={
              <Text className="font-semibold text-slate-700">
                Nomor Invoice
              </Text>
            }
            rules={
              disabledFields.nomor_invoice
                ? []
                : [
                    {
                      required: true,
                      whitespace: true,
                      message: "Nomor invoice tidak boleh kosong.",
                    },
                  ]
            }
            extra={
              <Text className="text-xs text-slate-400">
                {disabledFields.nomor_invoice
                  ? "Nomor invoice kosong (null), input dinonaktifkan."
                  : "Ubah jika nomor invoice perlu dikoreksi."}
              </Text>
            }
          >
            <Input
              size="large"
              disabled={disabledFields.nomor_invoice}
              placeholder={
                disabledFields.nomor_invoice
                  ? "-"
                  : "Contoh: LOG/202611/ENS/0003"
              }
              className="rounded-lg font-mono"
            />
          </Form.Item>

          <Form.Item
            name="status"
            label={
              <Text className="font-semibold text-slate-700">
                Status Invoice
              </Text>
            }
            extra={
              <Text className="text-xs text-slate-400">
                {disabledFields.status
                  ? "Status kosong (null), input dinonaktifkan."
                  : "Pilih status baru untuk memperbarui proses. Kosongkan bila hanya ingin mengubah tanggal atau payment term."}
              </Text>
            }
          >
            <Select
              size="large"
              allowClear
              showSearch
              disabled={disabledFields.status}
              placeholder={disabledFields.status ? "-" : "Pilih status..."}
              className="rounded-lg"
              options={statusOptions}
              onChange={(value) => setSelectedStatus(value ?? null)}
              optionFilterProp="label"
            />
          </Form.Item>

          {isReject && (
            <Form.Item
              name="reason_reject"
              label={
                <Text className="font-semibold text-slate-700">
                  Alasan Penolakan
                </Text>
              }
              rules={[
                {
                  required: true,
                  message: "Alasan penolakan wajib diisi.",
                },
              ]}
            >
              <Input.TextArea
                rows={3}
                maxLength={255}
                showCount
                placeholder="Tuliskan alasan invoice ditolak..."
                className="rounded-lg"
              />
            </Form.Item>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
            <Form.Item
              name="tanggal_invoice"
              label={
                <Text className="font-semibold text-slate-700">
                  Tanggal Invoice
                </Text>
              }
            >
              <DatePicker
                size="large"
                disabled={disabledFields.tanggal_invoice}
                format={DATE_FORMAT}
                placeholder={disabledFields.tanggal_invoice ? "-" : "YYYY-MM-DD"}
                className="w-full rounded-lg"
              />
            </Form.Item>

            <Form.Item
              name="tanggal_faktur"
              label={
                <Text className="font-semibold text-slate-700">
                  Tanggal Faktur Pajak
                </Text>
              }
            >
              <DatePicker
                size="large"
                disabled={disabledFields.tanggal_faktur}
                format={DATE_FORMAT}
                placeholder={disabledFields.tanggal_faktur ? "-" : "YYYY-MM-DD"}
                className="w-full rounded-lg"
              />
            </Form.Item>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
            <Form.Item
              name="payment_term"
              label={
                <Text className="font-semibold text-slate-700">
                  Payment Term
                </Text>
              }
              extra={
                <Text className="text-xs text-slate-400">
                  {disabledFields.payment_term
                    ? "Payment term kosong (null), input dinonaktifkan."
                    : "Kode payment term harus valid pada master (Z000 = Cash sampai Z150 = 150 hari)."}
                </Text>
              }
            >
              <Select
                size="large"
                allowClear
                showSearch
                disabled={disabledFields.payment_term}
                placeholder={
                  disabledFields.payment_term ? "-" : "Cari payment term..."
                }
                className="rounded-lg"
                options={paymentTermOptions}
                optionFilterProp="label"
              />
            </Form.Item>

            <Form.Item
              label={
                <Text className="font-semibold text-slate-700">
                  Simulasi estimated_date
                </Text>
              }
              extra={
                <Text className="text-xs text-slate-400">
                  {simulationExtraText}
                </Text>
              }
            >
              <Input
                size="large"
                disabled
                value={simulatedEstimatedDate}
                placeholder="-"
                className="rounded-lg font-semibold"
              />
            </Form.Item>
          </div>
        </Form>
      </div>
    </Modal>
  );
}
