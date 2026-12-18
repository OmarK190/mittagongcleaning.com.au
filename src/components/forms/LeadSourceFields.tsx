"use client";

import { useEffect, useState } from "react";
import {
  captureLeadSource,
  leadSourceFormValues,
  leadSourceKookaFields,
  type LeadSourceField,
} from "@/lib/leadSource";

export function LeadSourceFields({
  service,
  suburb,
}: {
  service?: string;
  suburb?: string;
}) {
  const [fields, setFields] = useState<LeadSourceField[]>([]);
  const [pageUrl, setPageUrl] = useState("");

  useEffect(() => {
    const state = captureLeadSource();
    const pagePath = window.location.pathname;
    const values = leadSourceFormValues(state, { pagePath, referrer: document.referrer });
    setPageUrl(window.location.href);
    setFields(leadSourceKookaFields(values, { service, suburb, pagePath }));
  }, [service, suburb]);

  return (
    <div data-lead-source-fields>
      <label className="sr-only">
        Page URL
        <input type="text" name="page_url" data-kooka-field="page_url" value={pageUrl} readOnly tabIndex={-1} />
      </label>
      {fields.map((field) => (
        <label key={field.name} className="sr-only">
          {field.label}
          <input
            type="text"
            name={field.name}
            data-kooka-field={field.kooka}
            value={field.value}
            readOnly
            tabIndex={-1}
          />
        </label>
      ))}
    </div>
  );
}
