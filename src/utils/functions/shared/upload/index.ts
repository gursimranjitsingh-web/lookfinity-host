import { AppDispatch } from "stores";
import { TAlertEnum } from "stores/alert";
import { pushMessageAlert } from "stores/alert/services";

export async function uploadFileToSignedUrl(
  signedUrl: string,
  file: File,
  dispatch: AppDispatch,
  onSuccess?: () => void,
  onError?: () => void,
): Promise<void> {
  try {
    const response = await fetch(signedUrl, {
      method: "PUT", // Typically, R2/S3 uses PUT for uploads.
      body: file,
      headers: {
        "Content-Type": file.type,
      },
    });
    if (response?.ok) onSuccess?.();
    return;
  } catch (error) {
    dispatch(
      pushMessageAlert({
        type: TAlertEnum.ERROR,
        message: "Something went wrong while uploading.",
      }),
    );
    onError?.();
    return;
  }
}
