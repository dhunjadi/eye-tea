import * as yup from "yup";

export const formValidationSchema = yup.object({
  fullName: yup.string().required(),
  email: yup.string().email().required(),
  phone: yup
    .string()
    .matches(/^\+\d+$/, {
      message: "Phone number must start with + and contain only digits",
      excludeEmptyString: true,
    })
    .nullable(),
  linkedIn: yup.string().url().nullable(),
  website: yup.string().url().nullable(),
  resume: yup
    .mixed<FileList>()
    .required("Resume is required")
    .test("required", "Resume is required", (value) => {
      return value instanceof FileList && value.length > 0;
    })
    .test("fileType", "Only PDF is allowed", (value) => {
      if (!(value instanceof FileList) || value.length === 0) return true;

      const file = value.item(0);

      return file?.type === "application/pdf";
    }),
  coverLetter: yup.string().nullable(),
  howDidYouHearAboutUs: yup.string().nullable(),
});

export type ValidationSchema = yup.InferType<typeof formValidationSchema>;
