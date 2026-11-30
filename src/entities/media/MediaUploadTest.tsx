"use client";

import { useMediaControllerUpload } from "@/shared/api/generated";
import { useSession } from "next-auth/react";
import type { ChangeEvent } from "react";

export default function MediaUploadTest() {
  const { data: session, status } = useSession();

  const accessToken = session?.user?.accessToken;

  const { mutate, isPending, isSuccess, isError, error } =
    useMediaControllerUpload({
      axios: {
        headers: accessToken
          ? {
              Authorization: `Bearer ${accessToken}`,
            }
          : {},
      },
    });

  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    mutate({
      data: {
        file: selectedFile,
      },
    });
  };

  return (
    <div className="space-y-4">
      <input
        type="file"
        accept="image/*"
        onChange={handleUpload}
        disabled={isPending || status === "loading"}
      />

      {isPending && <p>Uploading...</p>}
      {isSuccess && <p>Upload successful!</p>}
      {isError && <p>Upload failed: {error.message}</p>}
    </div>
  );
}
