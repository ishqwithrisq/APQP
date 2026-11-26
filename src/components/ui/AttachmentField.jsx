import React, { useRef, useState } from "react";
import { Paperclip, X, FileText, Download } from "lucide-react";
import {
  saveAttachment,
  getAttachment,
  deleteAttachment,
} from "../../utils/attachmentStore";
const MAX_SIZE = 2 * 1024 * 1024;
const ACCEPTED = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
];
export default function AttachmentField({
  attachments = [],
  onChange,
  label = "Attachments",
}) {
  const input = useRef(null);
  const [busy, setBusy] = useState(false);
  const add = async (event) => {
    const files = Array.from(event.target.files || []);
    const valid = [];
    setBusy(true);
    for (const file of files) {
      if (file.size > MAX_SIZE) {
        window.alert(`${file.name}: file exceeds the 2 MB limit.`);
        continue;
      }
      if (!ACCEPTED.includes(file.type)) {
        window.alert(
          `${file.name}: file type not supported. Use PDF, JPG, PNG, DOC or XLS.`,
        );
        continue;
      }
      const id = `file-${Date.now()}-${Math.random().toString(16).slice(2)}`;
      try {
        await saveAttachment(id, file);
        valid.push({
          id,
          name: file.name,
          size: file.size,
          type: file.type,
          modified: file.lastModified,
        });
      } catch {
        window.alert(`Could not store ${file.name} in this browser.`);
      }
    }
    if (valid.length) onChange([...attachments, ...valid]);
    setBusy(false);
    event.target.value = "";
  };
  const download = async (file) => {
    try {
      const record = await getAttachment(file.id);
      if (!record?.file) {
        window.alert(
          "This attachment is not available in this browser storage.",
        );
        return;
      }
      const url = URL.createObjectURL(record.file);
      const link = document.createElement("a");
      link.href = url;
      link.download = file.name;
      link.click();
      URL.revokeObjectURL(url);
    } catch {
      window.alert("Unable to retrieve this attachment.");
    }
  };
  const remove = async (file) => {
    await deleteAttachment(file.id);
    onChange(attachments.filter((item) => item.id !== file.id));
  };
  return (
    <div className="attachment-field">
      <div className="attachment-heading">
        <span>{label}</span>
        <small>PDF, JPG, PNG, DOC or XLS · Max 2 MB per file</small>
      </div>
      <input
        ref={input}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.xls,.xlsx"
        multiple
        hidden
        onChange={add}
      />
      <button
        type="button"
        className="attachment-pick"
        disabled={busy}
        onClick={() => input.current?.click()}
      >
        <Paperclip size={15} /> {busy ? "Adding files…" : "Attach file"}
      </button>
      {attachments.length > 0 && (
        <div className="attachment-list">
          {attachments.map((file) => (
            <div key={file.id}>
              <FileText size={15} />
              <span>
                {file.name}
                <small>{(file.size / 1024).toFixed(0)} KB</small>
              </span>
              <button
                type="button"
                aria-label="Download attachment"
                onClick={() => download(file)}
              >
                <Download size={14} />
              </button>
              <button
                type="button"
                aria-label="Remove attachment"
                onClick={() => remove(file)}
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
