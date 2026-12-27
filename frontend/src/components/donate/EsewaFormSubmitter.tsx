"use client";

import { useEffect, useRef } from "react";
import { EsewaInitiateResponse } from "@/lib/esewa";

interface EsewaFormSubmitterProps {
  data: EsewaInitiateResponse | null;
}

export function EsewaFormSubmitter({ data }: EsewaFormSubmitterProps) {
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (data && formRef.current) {
      formRef.current.submit();
    }
  }, [data]);

  if (!data) return null;

  return (
    <form
      ref={formRef}
      action={data.formUrl}
      method="POST"
      className="hidden"
      aria-hidden="true"
    >
      {Object.entries(data.payload).map(([key, value]) => (
        <input key={key} type="hidden" name={key} value={value} />
      ))}
    </form>
  );
}
