import { useTranslation } from "react-i18next";
import { useFormik } from "formik";
import { useCountUp } from "react-countup";
import { useRef } from "react";
import { FiArrowUpLeft } from "react-icons/fi";
import InputComponent from "../../components/common/input-component";
import Toggle from "../../components/common/toggle";
import { loginSchema } from "../../validations";
import { Aside, LoginStyles, MainSection } from "./styles";
import Button from "../../components/common/Button";
import IconHelp from "../../assets/icons/help.svg";
import LogoLight from "../../assets/brand/logo-light.svg";
import ShieldIcon from "../../assets/icons/shield.svg";

import MaskedIcon from "../../components/common/masked-icon";

const metricValues = {
  acceptanceRate: 75,
  averageResponse: 48,
  requestsThisYear: 1284,
};

const metricOrder = {
  en: ["acceptanceRate", "averageResponse", "requestsThisYear"],
  ar: ["requestsThisYear", "averageResponse", "acceptanceRate"],
};

const metricLabels = {
  acceptanceRate: "login.brandPanel.stats.acceptanceRate",
  averageResponse: "login.brandPanel.stats.averageResponse",
  requestsThisYear: "login.brandPanel.stats.requestsThisYear",
};

function AnimatedMetric({ end, start, delay }) {
  const countRef = useRef(null);

  useCountUp({
    ref: countRef,
    start,
    end,
    duration: 1.4,
    delay,
    separator: ",",
    startOnMount: true,
  });

  return <span ref={countRef} />;
}

function Login() {
  const { i18n, t } = useTranslation();
  const language = i18n.language.startsWith("ar") ? "ar" : "en";
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
    validationSchema: loginSchema,
    onSubmit: () => {},
  });

  return (
    <LoginStyles>
      <MainSection>
        <form onSubmit={formik.handleSubmit} noValidate>
          {/* <hgroup> */}
          <span>
            {t("login.form.onlyStaff")}{" "}
            <MaskedIcon
              src={ShieldIcon}
              alt={t("login.form.shieldAlt")}
              size={14}
              color="var(--gold-700)"
            />
          </span>
          <h1>{t("login.form.title")}</h1>
          <p className="description">{t("login.form.description")}</p>
          {/* </hgroup> */}

          <div>
            <InputComponent
              fieldLabel={t("login.form.email")}
              name="email"
              type="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              autoComplete="email"
              placeholder="name@example.com"
              error={formik.errors.email}
              touched={formik.touched.email}
            />
            <InputComponent
              fieldLabel={t("login.form.password")}
              name="password"
              type="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              autoComplete="current-password"
              placeholder={t("login.form.passwordPlaceholder")}
              showPasswordLabel={t("login.form.showPassword")}
              hidePasswordLabel={t("login.form.hidePassword")}
              error={formik.errors.password}
              touched={formik.touched.password}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div style={{ display: "flex", alignItems: "center" }}>
                <span
                  style={{ marginInlineEnd: "0.5rem", textAlign: "center" }}
                >
                  {t("login.form.rememberMe")}
                </span>
                <Toggle
                  on={formik.values.rememberMe}
                  onChange={(value) =>
                    formik.setFieldValue("rememberMe", value)
                  }
                  aria-label={t("login.form.rememberMe")}
                />
              </div>
              <p>{t("login.form.forgotPassword")}</p>
            </div>
          </div>

          <Button type="submit" variant="primary" fullWidth size="L">
            <span>{t("login.form.login")}</span>
            <FiArrowUpLeft aria-hidden="true" />
          </Button>

          <p role="note">
            <span>{t("login.form.note")}</span>
            <MaskedIcon
              src={IconHelp}
              alt={t("login.form.noteIconAlt")}
              size={16}
              color="var(--ink-600)"
            />
            {/* <FiInfo aria-hidden="true" /> */}
          </p>
        </form>
      </MainSection>

      <Aside>
        <img
          src={LogoLight}
          alt={t("common.siteName")}
          width={181}
          height={56}
        />
        <div>
          <p>{t("login.brandPanel.dashboard")}</p>
          <h2>{t("login.brandPanel.title")}</h2>
          <p>{t("login.brandPanel.subtitle")}</p>
        </div>
        <div role="list" aria-label={t("login.brandPanel.stats.ariaLabel")}>
          {metricOrder[language].map((key, index) => (
            <div key={key} role="listitem">
              <strong dir="ltr">
                <AnimatedMetric
                  start={prefersReducedMotion ? metricValues[key] : 0}
                  end={metricValues[key]}
                  delay={prefersReducedMotion ? 0 : index * 0.18}
                />
                {key === "acceptanceRate" && "%"}
                {key === "averageResponse" &&
                  t("login.brandPanel.stats.hoursUnit")}
              </strong>
              <span>{t(metricLabels[key])}</span>
            </div>
          ))}
        </div>
      </Aside>
    </LoginStyles>
  );
}

export default Login;
