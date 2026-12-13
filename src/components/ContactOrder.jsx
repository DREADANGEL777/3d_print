import { useState } from "react";
import { uploadToCloudinary } from "../cloudinary.js";

const ALLOWED_EXTENSIONS = ["png", "jpg", "jpeg", "doc", "docx", "stl", "3mf", "amf", "glb", "gltf"];
const MAX_FILES = 5;
const MAX_SIZE = 50 * 1024 * 1024;

const copy = {
  title: "Зв’яжіться з нами",
  lead: "Надішліть модель, креслення або ескіз — ",
  leadAccent: "ми розрахуємо вартість протягом години.",
  formTitle: "Отримати розрахунок",
  name: "Ім’я", namePlaceholder: "Ваше ім’я", phone: "Телефон", phonePlaceholder: "+38 (0__) ___-__-__",
  message: "Опис завдання", messagePlaceholder: "Що потрібно надрукувати або змоделювати?", drag: "Перетягніть файли сюди або оберіть їх",
  submit: "Надіслати заявку", sending: "Завантаження…", note: "Натискаючи кнопку, ви погоджуєтесь з обробкою персональних даних",
  successTitle: "Дякуємо за заявку!", successText: "Ми зв’яжемося з вами протягом години в робочий час.", error: "Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте нам.",
};

export default function ContactOrder() {
  const [status, setStatus] = useState("idle");
  const [files, setFiles] = useState([]);
  const [progress, setProgress] = useState({});
  const [dragActive, setDragActive] = useState(false);

  function addFiles(selected) {
    const incoming = Array.from(selected || []);
    if (files.length + incoming.length > MAX_FILES) return window.alert("Максимально можна додати 5 файлів");
    const valid = incoming.filter(file => {
      const extension = file.name.split(".").pop().toLowerCase();
      if (!ALLOWED_EXTENSIONS.includes(extension)) { window.alert(`${file.name}: недопустимий формат`); return false; }
      if (file.size > MAX_SIZE) { window.alert(`${file.name}: файл більший за 50 MB`); return false; }
      return true;
    });
    setFiles(previous => [...previous, ...valid]);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (form.botcheck.checked) return;
    if (!files.length) return window.alert("Додайте хоча б один файл");
    setStatus("sending");
    try {
      const uploaded = [];
      for (const file of files) {
        const url = await uploadToCloudinary(file, value => setProgress(previous => ({ ...previous, [file.name]: value })));
        uploaded.push({ name: file.name, url });
      }
      const [{ db }, { addDoc, collection, serverTimestamp }] = await Promise.all([import("../firebase.js"), import("firebase/firestore")]);
      await addDoc(collection(db, "leads"), { name: form.name.value.trim(), phone: form.phone.value.trim(), message: form.message.value.trim(), files: uploaded, createdAt: serverTimestamp() });
      setStatus("success"); setFiles([]); setProgress({}); form.reset();
    } catch (error) {
      console.error("Firestore submit failed:", error); setStatus("error");
    }
  }

  return <div className="contact-order">
    {status === "success" ? <div className="contact-success"><div className="contact-success__icon">✓</div><h3>{copy.successTitle}</h3><p>{copy.successText}</p></div> : <>
      <h3 className="contact-order__title">{copy.formTitle}</h3>
      <form onSubmit={handleSubmit}>
        <input type="checkbox" name="botcheck" className="contact-honeypot" tabIndex="-1" autoComplete="off" />
        <label>{copy.name}<input name="name" type="text" placeholder={copy.namePlaceholder} required /></label>
        <label>{copy.phone}<input name="phone" type="tel" placeholder={copy.phonePlaceholder} required /></label>
        <label>{copy.message}<textarea name="message" rows="4" placeholder={copy.messagePlaceholder} /></label>
        <div className={`upload-box${dragActive ? " active" : ""}`} onDragOver={event => { event.preventDefault(); setDragActive(true); }} onDragLeave={() => setDragActive(false)} onDrop={event => { event.preventDefault(); setDragActive(false); addFiles(event.dataTransfer.files); }}><p>{copy.drag}</p><input type="file" multiple accept={ALLOWED_EXTENSIONS.map(extension => `.${extension}`).join(",")} onChange={event => addFiles(event.target.files)} /></div>
        <div className="file-list">{files.map((file, index) => <div className="file-item" key={`${file.name}-${index}`}><span>{file.name}</span><button type="button" onClick={() => setFiles(previous => previous.filter((_, i) => i !== index))}>✕</button>{progress[file.name] !== undefined && <small>{progress[file.name]}%</small>}</div>)}</div>
        {status === "error" && <p className="contact-form-error">{copy.error}</p>}
        <button type="submit" className="button contact-submit" disabled={status === "sending"}>{status === "sending" ? copy.sending : copy.submit}</button>
        <p className="contact-form-note">{copy.note}</p>
      </form>
    </>}
  </div>;
}

