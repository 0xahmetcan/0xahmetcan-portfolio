import { FaCheckCircle, FaExternalLinkAlt } from "react-icons/fa";
import { useTranslation } from "react-i18next";

function formatDate(date, language) {
  if (!date) return null;

  const [year, month] = date.split("-").map(Number);

  return new Date(year, month - 1).toLocaleDateString(
    language === "tr" ? "tr-TR" : "en-US",
    { month: "short", year: "numeric" }
  );
}

function CertificateCard({
  title,
  issuer,
  date,
  kind,
  credentialId,
  verify,
  image,
  badge,
}) {
  const { t, i18n } = useTranslation();

  const issued = formatDate(date, i18n.language);

  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 transition-all duration-300 hover:-translate-y-2 hover:border-sky-500/40 hover:shadow-xl hover:shadow-sky-500/10">

      {/* Image — opens the full-size certificate */}

      <a
        href={image}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${title} — ${t("certificates.viewImage")}`}
        className="relative block aspect-[4/3] overflow-hidden border-b border-slate-800 bg-slate-950"
      >
        <img
          src={image}
          alt={`${title} — ${issuer}`}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-contain transition duration-300 group-hover:scale-[1.03] ${
            badge ? "p-10" : "p-5"
          }`}
        />
      </a>

      <div className="flex flex-1 flex-col p-6">

        <span className="self-start rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-400">
          {t(`certificates.kinds.${kind}`)}
        </span>

        <h4 className="mt-4 text-xl font-semibold leading-snug text-white">
          {title}
        </h4>

        <p className="mt-1 text-slate-400">
          {issuer}
        </p>

        {(issued || credentialId) && (
          <p className="mt-3 break-all font-mono text-xs text-slate-500">
            {issued}
            {issued && credentialId && " · "}
            {credentialId && `${t("certificates.credentialId")}: ${credentialId}`}
          </p>
        )}

        {verify && (
          <a
            href={verify}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 self-start rounded-xl border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:border-sky-500 hover:text-sky-400"
          >
            <FaCheckCircle />
            {t("certificates.verify")}
            <FaExternalLinkAlt size={11} />
          </a>
        )}

      </div>

    </div>
  );
}

export default CertificateCard;
