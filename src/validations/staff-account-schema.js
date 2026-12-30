import * as Yup from "yup";

export const createStaffAccountSchema = (t, isEdit) =>
  Yup.object({
    firstName: Yup.string()
      .trim()
      .required(t("staffAccounts.modal.validation.firstName")),
    lastName: Yup.string()
      .trim()
      .required(t("staffAccounts.modal.validation.lastName")),
    email: Yup.string()
      .trim()
      .email(t("staffAccounts.modal.validation.emailInvalid"))
      .required(t("staffAccounts.modal.validation.email")),
    password: isEdit
      ? Yup.string()
      : Yup.string().required(t("staffAccounts.modal.validation.password")),
    role: Yup.string()
      .oneOf(["admin", "employee"])
      .required(),
  });
