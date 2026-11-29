"use client";

// import { useMediaControllerUpload } from "@/shared/api/generated";
// import { useSession } from "next-auth/react";
// import type { ChangeEvent } from "react";

// export default function MediaUploadTest() {
//   const { data: session, status } = useSession();

//   const accessToken = session?.user?.accessToken;

//   const { mutate, isPending, isSuccess, isError, error } =
//     useMediaControllerUpload({
//       axios: {
//         headers: accessToken
//           ? {
//               Authorization: `Bearer ${accessToken}`,
//             }
//           : {},
//       },
//     });

//   const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
//     const selectedFile = event.target.files?.[0];

//     if (!selectedFile) return;

//     mutate({
//       data: {
//         file: selectedFile,
//       },
//     });
//   };

//   return (
//     <div className="space-y-4">
//       <input
//         type="file"
//         accept="image/*"
//         onChange={handleUpload}
//         disabled={isPending || status === "loading"}
//       />

//       {isPending && <p>Uploading...</p>}
//       {isSuccess && <p>Upload successful!</p>}
//       {isError && <p>Upload failed: {error.message}</p>}
//     </div>
//   );
// }

"use client";

import { useMediaControllerGetFile } from "@/shared/api/generated";
import { useSession } from "next-auth/react";

export default function MediaGetTest() {
  const { data: session } = useSession();

  const mediaId = 1; // Replace with an existing media ID

  const { data, isLoading, isError, error } = useMediaControllerGetFile(
    mediaId,
    {
      axios: {
        headers: session?.user?.accessToken
          ? {
              Authorization: `Bearer ${session.user.accessToken}`,
            }
          : {},
      },
    },
  );

  if (isLoading) return <p>Loading media...</p>;

  if (isError) return <p>Error: {error.message}</p>;

  if (!data) return <p>No media found.</p>;

  const imageUrl = URL.createObjectURL(data.data);

  return <img src={imageUrl} alt="Media test" />;
}
