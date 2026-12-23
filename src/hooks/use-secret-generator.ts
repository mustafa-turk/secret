import { useCallback, useEffect, useState } from "react";

import createRandomString from "@/helpers/create-random-string";

import { SECRET_LENGTH, SecretType } from "@/constants";

export default function useSecretGenerator() {
  const [type, setType] = useState<SecretType>("SHORT");
  // Empty until mounted, so a secret is never part of the server-rendered HTML.
  const [secret, setSecret] = useState("");

  useEffect(() => {
    setSecret(createRandomString(SECRET_LENGTH.SHORT));
  }, []);

  const regenerate = useCallback(() => {
    setSecret(createRandomString(SECRET_LENGTH[type]));
  }, [type]);

  // Updates both together, so the layout never shows a secret of another length.
  const changeType = useCallback((next: SecretType) => {
    setType(next);
    setSecret(createRandomString(SECRET_LENGTH[next]));
  }, []);

  return { secret, type, regenerate, changeType };
}
