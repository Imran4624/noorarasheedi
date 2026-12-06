import { type FormEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { Clock, MapPin, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { site } from "../../config/site";
import { useLang } from "../../hooks/useLang";
import { useOpenStatus } from "../../hooks/useOpenStatus";
import { cn } from "../../lib/cn";
import { buildWhatsAppUrl } from "../../lib/whatsapp";
import { WhatsAppGlyph } from "../icons/WhatsAppGlyph";
import { Button } from "../ui/Button";
import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";

const serviceIds = ["plumbing", "electrical", "tile", "maintenance", "other"] as const;
type ServiceId = (typeof serviceIds)[number];

type Field = "name" | "phone" | "service" | "message";

function validPhone(value: string): boolean {
  const trimmed = value.trim();
  const digits = trimmed.replace(/\D/g, "");
  return /^[0-9+\s()-]+$/.test(trimmed) && digits.length >= 8 && digits.length <= 15;
}

export default function Contact() {
  const { t } = useTranslation();
  const lang = useLang();
  const open = useOpenStatus();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<ServiceId | "">("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState(false);
  const [fallback, setFallback] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Partial<Record<Field, string>> = {};
    if (name.trim().length < 2) next.name = t("contact.form.errors.name");
    if (!validPhone(phone)) next.phone = t("contact.form.errors.phone");
    if (!service) next.service = t("contact.form.errors.service");
    if (message.trim().length < 10) next.message = t("contact.form.errors.message");
    setErrors(next);
    if (Object.keys(next).length > 0 || !service) return;

    const text = [
      t("contact.form.greeting", { name: site.shortName[lang] }),
      "",
      `${t("contact.form.name")}: ${name.trim()}`,
      `${t("contact.form.phone")}: ${phone.trim()}`,
      `${t("contact.form.service")}: ${t(`contact.services.${service}`)}`,
      "",
      message.trim(),
    ].join("\n");
    const url = buildWhatsAppUrl(text);
    const popup = window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
    setFallback(popup ? "" : url);
  };

  return (
    <Section id="contact" labelledBy="contact-title">
      <SectionHeading
        id="contact-title"
        eyebrow={t("contact.eyebrow")}
        title={t("contact.title")}
        subtitle={t("contact.subtitle")}
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <ContactLink
            href={`tel:${site.phone.tel}`}
            icon={<Phone className="h-5 w-5" aria-hidden="true" />}
            label={t("contact.phone")}
            value={<span dir="ltr">{site.phone.display}</span>}
          />
          <ContactLink
            href={site.phone.whatsapp}
            external
            icon={<WhatsAppGlyph className="h-5 w-5" />}
            label={t("contact.whatsapp")}
            value={t("hero.whatsapp")}
          />
          <ContactLink
            href={site.maps.link}
            external
            icon={<MapPin className="h-5 w-5" aria-hidden="true" />}
            label={t("contact.location")}
            value={t("contact.openMaps")}
          />
          <div className="rounded-card border border-steel bg-coal p-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-glow/10 text-glow">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm text-muted">{t("contact.hours")}</p>
                <p className="mt-1 flex items-center gap-2 font-semibold text-light">
                  <span className={cn("h-2.5 w-2.5 rounded-full", open ? "bg-spark" : "bg-muted")} />
                  {open ? t("contact.open") : t("contact.closed")}
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-7 text-muted">{site.hours.display[lang]}</p>
          </div>
        </div>

        <form onSubmit={onSubmit} noValidate className="rounded-card border border-steel bg-coal p-5 sm:p-6">
          <div className="grid gap-4">
            <Field
              id="contact-name"
              label={t("contact.form.name")}
              error={errors.name}
              input={
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  value={name}
                  placeholder={t("contact.form.namePlaceholder")}
                  onChange={(event) => setName(event.target.value)}
                  className={inputClass(Boolean(errors.name))}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                />
              }
            />
            <Field
              id="contact-phone"
              label={t("contact.form.phone")}
              error={errors.phone}
              input={
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  dir="ltr"
                  value={phone}
                  placeholder={t("contact.form.phonePlaceholder")}
                  onChange={(event) => setPhone(event.target.value)}
                  className={cn(inputClass(Boolean(errors.phone)), "text-start")}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                />
              }
            />
            <Field
              id="contact-service"
              label={t("contact.form.service")}
              error={errors.service}
              input={
                <select
                  id="contact-service"
                  name="service"
                  value={service}
                  onChange={(event) => setService(event.target.value as ServiceId | "")}
                  className={inputClass(Boolean(errors.service))}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? "contact-service-error" : undefined}
                >
                  <option value="">{t("contact.form.servicePlaceholder")}</option>
                  {serviceIds.map((id) => (
                    <option key={id} value={id}>
                      {t(`contact.services.${id}`)}
                    </option>
                  ))}
                </select>
              }
            />
            <Field
              id="contact-message"
              label={t("contact.form.message")}
              error={errors.message}
              input={
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={message}
                  placeholder={t("contact.form.messagePlaceholder")}
                  onChange={(event) => setMessage(event.target.value)}
                  className={inputClass(Boolean(errors.message))}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                />
              }
            />
          </div>
          <Button type="submit" className="mt-5 w-full sm:w-auto">
            {t("contact.form.submit")}
          </Button>
          {sent ? (
            <p className="mt-3 text-sm text-spark" role="status">
              {t("contact.form.success")}
            </p>
          ) : null}
          {fallback ? (
            <p className="mt-2 text-sm text-muted">
              {t("contact.form.fallback")}{" "}
              <a href={fallback} className="text-glow underline" target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </p>
          ) : null}
        </form>
      </div>
      <LazyMap />
    </Section>
  );
}

function ContactLink({
  href,
  icon,
  label,
  value,
  external = false,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  value: ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="flex items-center gap-3 rounded-card border border-steel bg-coal p-4 transition hover:border-glow/50"
    >
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-glow/10 text-glow">{icon}</span>
      <span>
        <span className="block text-sm text-muted">{label}</span>
        <span className="mt-0.5 block font-semibold text-light">{value}</span>
      </span>
    </a>
  );
}

function Field({
  id,
  label,
  error,
  input,
}: {
  id: string;
  label: string;
  error?: string;
  input: ReactNode;
}) {
  return (
    <label className="block text-sm font-medium text-light" htmlFor={id}>
      {label}
      <span className="mt-1.5 block font-normal">{input}</span>
      {error ? (
        <span id={`${id}-error`} className="mt-1 block text-sm text-[#FF8A7A]" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}

function inputClass(invalid: boolean): string {
  return cn(
    "w-full rounded-2xl border bg-night px-4 py-3 text-base text-light outline-none placeholder:text-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow",
    invalid ? "border-[#FF8A7A]" : "border-steel",
  );
}

function LazyMap() {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="mt-8">
      <div className="overflow-hidden rounded-card border border-steel bg-coal shadow-card">
        {show ? (
          <iframe
            title={t("contact.mapTitle")}
            src={site.maps.mapEmbedUrl}
            className="h-[320px] w-full md:h-[420px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <div className="h-[320px] md:h-[420px]" />
        )}
      </div>
      <p className="mt-3 text-sm text-muted">
        {t("contact.mapNote")}{" "}
        <a href={site.maps.link} className="text-glow underline" target="_blank" rel="noopener noreferrer">
          {t("contact.openMaps")}
        </a>
      </p>
    </div>
  );
}
