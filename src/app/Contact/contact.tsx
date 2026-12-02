"use client";
import React, { useState } from "react";
import { Send, Mail, MapPin, Copy, Check, MessageCircle, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import emailjs from "emailjs-com";
import SectionHeading from "../components/SectionHeading";
import { useLang } from "../lib/i18n";
import styles from "./contact.module.css";

const EMAIL = "syauqi171715@gmail.com";
const WHATSAPP = "6281384852270";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "sending" | "ok" | "error";
type FieldError = "" | "name" | "email-empty" | "email-invalid" | "message";

const Contact = () => {
  const { t } = useLang();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  // errors are kept as codes, so they change language together with the page
  const [errors, setErrors] = useState<{ name: FieldError; email: FieldError; message: FieldError }>({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  const errorText = (code: FieldError) =>
    ({
      "": "",
      name: t("Please enter your name.", "Mohon isi nama Anda."),
      "email-empty": t("Please enter your email.", "Mohon isi email Anda."),
      "email-invalid": t("Use a valid email, for example name@company.com.", "Gunakan email yang valid, misalnya nama@perusahaan.com."),
      message: t("Please write a short message.", "Mohon tulis pesan singkat."),
    })[code];

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name as keyof typeof errors]) setErrors((er) => ({ ...er, [name]: "" }));
    if (status === "ok" || status === "error") setStatus("idle");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: the mailto link still works */
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: { name: FieldError; email: FieldError; message: FieldError } = { name: "", email: "", message: "" };
    if (!form.name.trim()) next.name = "name";
    if (!form.email.trim()) next.email = "email-empty";
    else if (!EMAIL_PATTERN.test(form.email)) next.email = "email-invalid";
    if (!form.message.trim()) next.message = "message";
    setErrors(next);
    if (next.name || next.email || next.message) {
      const id = next.name ? "contact-name" : next.email ? "contact-email" : "contact-message";
      document.getElementById(id)?.focus();
      return;
    }

    setStatus("sending");
    emailjs
      .send("service_eh2lmed", "template_qgdnaek", { name: form.name, email: form.email, message: form.message }, "8EP4fAZSexKjUMg6a")
      .then(
        () => {
          setForm({ name: "", email: "", message: "" });
          setStatus("ok");
        },
        (err) => {
          console.error(err);
          setStatus("error");
        }
      );
  };

  const sending = status === "sending";

  return (
    <section className={styles.section} aria-labelledby="contact-heading">
      <div className={styles.inner}>
        <SectionHeading
          id="contact-heading"
          eyebrow={t("Contact", "Kontak")}
          parts={t(
            [{ text: "Let's build or fix something" }, { text: "together", accent: true }],
            [{ text: "Mari membangun atau memperbaiki sesuatu" }, { text: "bersama", accent: true }]
          )}
          lead={t(
            "Open to IT support, integration, and full-stack roles, and happy to talk about banking systems, web apps, or collaboration.",
            "Terbuka untuk peran IT support, integrasi, dan full-stack, serta senang berdiskusi tentang sistem perbankan, aplikasi web, atau kolaborasi."
          )}
        />

        <div className={styles.layout}>
          <div className={styles.info} data-reveal="left">
            <div className={styles.infoCard}>
              <span className={styles.iconBox}><Mail size={20} aria-hidden="true" /></span>
              <div className={styles.infoText}>
                <span className={styles.infoLabel}>Email</span>
                <a href={`mailto:${EMAIL}`} className={styles.infoValue}>{EMAIL}</a>
              </div>
              <button
                type="button"
                className={styles.copyBtn}
                onClick={copyEmail}
                aria-label={copied ? t("Email copied", "Email tersalin") : t("Copy email address", "Salin alamat email")}
              >
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                <span>{copied ? t("Copied", "Tersalin") : t("Copy", "Salin")}</span>
              </button>
            </div>

            <a className={styles.infoCard} href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer">
              <span className={styles.iconBox}><MessageCircle size={20} aria-hidden="true" /></span>
              <div className={styles.infoText}>
                <span className={styles.infoLabel}>WhatsApp</span>
                <span className={styles.infoValue}>+62 813-8485-2270</span>
              </div>
              <ArrowUpRight size={18} className={styles.arrow} aria-hidden="true" />
            </a>

            <a className={styles.infoCard} href="https://www.linkedin.com/in/syauqi-akmal-deffansyah-9833261b7/" target="_blank" rel="noopener noreferrer">
              <span className={styles.iconBox}><FaLinkedin size={20} aria-hidden="true" /></span>
              <div className={styles.infoText}>
                <span className={styles.infoLabel}>LinkedIn</span>
                <span className={styles.infoValue}>syauqi-akmal-deffansyah</span>
              </div>
              <ArrowUpRight size={18} className={styles.arrow} aria-hidden="true" />
            </a>

            <a className={styles.infoCard} href="https://github.com/syauqiakmal" target="_blank" rel="noopener noreferrer">
              <span className={styles.iconBox}><FaGithub size={20} aria-hidden="true" /></span>
              <div className={styles.infoText}>
                <span className={styles.infoLabel}>GitHub</span>
                <span className={styles.infoValue}>github.com/syauqiakmal</span>
              </div>
              <ArrowUpRight size={18} className={styles.arrow} aria-hidden="true" />
            </a>

            <div className={styles.infoCard}>
              <span className={styles.iconBox}><MapPin size={20} aria-hidden="true" /></span>
              <div className={styles.infoText}>
                <span className={styles.infoLabel}>{t("Based in", "Berdomisili di")}</span>
                <span className={styles.infoValue}>Jakarta, Indonesia</span>
              </div>
            </div>
          </div>

          <form data-reveal="right" className={styles.form} onSubmit={submit} noValidate>
            <h3 className={styles.formTitle}>{t("Send a message", "Kirim pesan")}</h3>

            <div className={styles.field}>
              <label htmlFor="contact-name">{t("Name", "Nama")}</label>
              <input
                id="contact-name" name="name" type="text" autoComplete="name" value={form.name} onChange={onChange}
                placeholder={t("Your full name", "Nama lengkap Anda")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "err-name" : undefined}
              />
              {errors.name && <p id="err-name" role="alert" className={styles.error}>{errorText(errors.name)}</p>}
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email" name="email" type="email" inputMode="email" autoComplete="email" spellCheck={false} value={form.email} onChange={onChange}
                placeholder={t("name@company.com", "nama@perusahaan.com")} aria-invalid={!!errors.email} aria-describedby={errors.email ? "err-email" : undefined}
              />
              {errors.email && <p id="err-email" role="alert" className={styles.error}>{errorText(errors.email)}</p>}
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-message">{t("Message", "Pesan")}</label>
              <textarea
                id="contact-message" name="message" rows={6} autoComplete="off" value={form.message} onChange={onChange}
                placeholder={t("Tell me about the role, project, or question…", "Ceritakan tentang peran, proyek, atau pertanyaan Anda…")}
                aria-invalid={!!errors.message} aria-describedby={errors.message ? "err-message" : undefined}
              />
              {errors.message && <p id="err-message" role="alert" className={styles.error}>{errorText(errors.message)}</p>}
            </div>

            <button type="submit" className={styles.submit} disabled={sending}>
              {sending ? (
                <>
                  <span className={styles.spinner} aria-hidden="true" /> {t("Sending…", "Mengirim…")}
                </>
              ) : (
                <>
                  <Send size={18} aria-hidden="true" /> {t("Send message", "Kirim pesan")}
                </>
              )}
            </button>

            <div aria-live="polite" className={styles.statusBox}>
              {status === "ok" && <p className={styles.ok}>{t("Thank you! Your message was sent. I will get back to you soon.", "Terima kasih! Pesan Anda terkirim. Saya akan segera membalas.")}</p>}
              {status === "error" && (
                <p className={styles.fail}>
                  {t("Sorry, the message could not be sent. Please try again or email me at ", "Maaf, pesan tidak dapat dikirim. Silakan coba lagi atau kirim email ke ")}
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
