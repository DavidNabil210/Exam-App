"use client";

import { useState } from "react";
import { ForgotPasswordForm } from "./forgot-password-form";
import { ResetLinkSent } from "./reset-link-sent";

export function ForgotPasswordFlow() {
  const [sentTo, setSentTo] = useState<string>();
  const [lastEmail, setLastEmail] = useState<string>(); 

  if (sentTo) {
    return (
      <ResetLinkSent
        email={sentTo}
        onBack={() => {
          setLastEmail(sentTo);
          setSentTo(undefined);
        }}
      />
    );
  }

  return <ForgotPasswordForm defaultEmail={lastEmail} onSent={setSentTo} />;
}