import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useFormik } from "formik";
import { FiRefreshCw } from "react-icons/fi";
import Xicon from "../../../assets/icons/x.svg";

import Button from "../../common/Button";
import { createStaffAccountSchema } from "../../../validations/staff-account-schema";

import {
  Backdrop,
  Modal,
  Header,
  Heading,
  CloseButton,
  Form,
  FieldsGrid,
  Field,
  Label,
  TextInput,
  Helper,
  RolesGrid,
  RoleOption,
  RoleIcon,
  RoleCopy,
  PasswordTools,
  Footer,
} from "./styles";
import MaskedIcon from "../../common/masked-icon";

const createInitialValues = (account, t) => {
  const localizedName = account?.nameKey
    ? t(`staffAccounts.accounts.${account.nameKey}.name`)
    : "";
  const [localizedFirstName = "", ...localizedLastName] = localizedName
    .trim()
    .split(/\s+/);

  return {
    firstName: account?.firstName || localizedFirstName,
    lastName: account?.lastName || localizedLastName.join(" "),
    email: account?.email || "",
    role: account?.role || "employee",
    password: "",
  };
};

const generatePassword = () => {
  const chars =
    "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%";

  const values = new Uint32Array(14);
  crypto.getRandomValues(values);

  return Array.from(values, (value) => chars[value % chars.length]).join("");
};

function StaffAccountModal({
  isOpen,
  mode = "create",
  account,
  onClose,
  onSubmit,
}) {
  const { t, i18n } = useTranslation();

  const isEdit = mode === "edit";

  const formFields = [
    {
      name: "firstName",
      label: "staffAccounts.modal.firstName",
      placeholder: "staffAccounts.modal.firstNamePlaceholder",
      autoComplete: "given-name",
    },
    {
      name: "lastName",
      label: "staffAccounts.modal.lastName",
      placeholder: "staffAccounts.modal.lastNamePlaceholder",
      autoComplete: "family-name",
    },
    {
      name: "email",
      label: "staffAccounts.modal.email",
      type: "email",
      placeholder: "staffAccounts.modal.emailPlaceholder",
      autoComplete: "email",
      dir: "ltr",
      fullRow: true,
    },
    ...(!isEdit
      ? [
          {
            name: "password",
            label: "staffAccounts.modal.temporaryPassword",
            placeholder: "staffAccounts.modal.passwordPlaceholder",
            autoComplete: "new-password",
            dir: "ltr",
            fullRow: true,
          },
        ]
      : []),
  ];
  const accountFields = formFields.filter((field) => field.name !== "password");
  const passwordFields = formFields.filter(
    (field) => field.name === "password",
  );

  const formik = useFormik({
    initialValues: createInitialValues(account, t),
    validationSchema: createStaffAccountSchema(t, isEdit),
    onSubmit: (values) => {
      onSubmit?.({
        ...values,
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        email: values.email.trim(),
      });
    },
  });
  const { resetForm } = formik;

  const renderInputField = (field) => {
    const error = formik.touched[field.name] && formik.errors[field.name];

    return (
      <Field
        key={field.name}
        className={field.fullRow ? "full-row" : undefined}
      >
        <Label htmlFor={`staff-account-${field.name}`}>{t(field.label)}</Label>

        <TextInput
          id={`staff-account-${field.name}`}
          name={field.name}
          type={field.type || "text"}
          autoComplete={field.autoComplete}
          value={formik.values[field.name]}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          placeholder={t(field.placeholder)}
          $invalid={Boolean(error)}
          dir={field.dir || i18n.dir()}
          aria-invalid={Boolean(error)}
        />

        <Helper
          $error={Boolean(error)}
          $reserve
          aria-live="polite"
        >
          {error || "\u00a0"}
        </Helper>

        {field.name === "password" && (
          <PasswordTools>
            <Helper>{t("staffAccounts.modal.passwordHint")}</Helper>
            <button
              type="button"
              onClick={() =>
                formik.setFieldValue("password", generatePassword())
              }
            >
              <FiRefreshCw />
              {t("staffAccounts.modal.generatePassword")}
            </button>
          </PasswordTools>
        )}
      </Field>
    );
  };

  useEffect(() => {
    if (!isOpen) return;

    resetForm({ values: createInitialValues(account, t) });

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, account, onClose, t, resetForm]);

  if (!isOpen) return null;

  return (
    <Backdrop
      onMouseDown={(event) =>
        event.target === event.currentTarget && onClose?.()
      }
    >
      <Modal
        role="dialog"
        aria-modal="true"
        aria-labelledby="staff-account-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <Header>
          <Heading>
            <span>
              {t(
                isEdit
                  ? "staffAccounts.modal.editEyebrow"
                  : "staffAccounts.modal.createEyebrow",
              )}
            </span>

            <h2 id="staff-account-modal-title">
              {t(
                isEdit
                  ? "staffAccounts.modal.editTitle"
                  : "staffAccounts.modal.createTitle",
              )}
            </h2>
          </Heading>

          <CloseButton
            type="button"
            aria-label={t("staffAccounts.modal.close")}
            onClick={onClose}
          >
            {/* <FiX /> */}
            <MaskedIcon src={Xicon} size={18} color="var(--ink-700)" />
          </CloseButton>
        </Header>

        <Form onSubmit={formik.handleSubmit} noValidate>
          <FieldsGrid>
            {accountFields.map(renderInputField)}
          </FieldsGrid>

          <Field>
            <Label>{t("staffAccounts.modal.role")}</Label>

            <RolesGrid>
              <RoleOption
                type="button"
                $selected={formik.values.role === "admin"}
                onClick={() => formik.setFieldValue("role", "admin")}
                aria-pressed={formik.values.role === "admin"}
              >
                <RoleIcon $selected={formik.values.role === "admin"}>
                  ♙
                </RoleIcon>

                <RoleCopy>
                  <strong>{t("staffAccounts.modal.admin")}</strong>

                  <span>{t("staffAccounts.modal.adminDescription")}</span>
                </RoleCopy>
              </RoleOption>

              <RoleOption
                type="button"
                $selected={formik.values.role === "employee"}
                onClick={() => formik.setFieldValue("role", "employee")}
                aria-pressed={formik.values.role === "employee"}
              >
                <RoleIcon $selected={formik.values.role === "employee"}>
                  ♟
                </RoleIcon>

                <RoleCopy>
                  <strong>{t("staffAccounts.modal.employee")}</strong>

                  <span>{t("staffAccounts.modal.employeeDescription")}</span>
                </RoleCopy>
              </RoleOption>
            </RolesGrid>
          </Field>

          {passwordFields.length > 0 && (
            <FieldsGrid>{passwordFields.map(renderInputField)}</FieldsGrid>
          )}

          <Footer>
            <Button type="submit" variant="primary" size="large">
              {t(
                isEdit
                  ? "staffAccounts.modal.saveChanges"
                  : "staffAccounts.modal.create",
              )}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="large"
              onClick={onClose}
            >
              {t("staffAccounts.modal.cancel")}
            </Button>
          </Footer>
        </Form>
      </Modal>
    </Backdrop>
  );
}

export default StaffAccountModal;
