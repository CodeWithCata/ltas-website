export interface ContactFormField {
  id: string;
  label: string;
  name: string;
  type: "text" | "email" | "tel" | "textarea" | "select";
  placeholder: string;
  required: boolean;
  options?: { value: string; label: string }[];
}

export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consent: boolean;
}

export const contactFormFields: ContactFormField[] = [
  {
    id: "firstName",
    label: "Prenume",
    name: "firstName",
    type: "text",
    placeholder: "Introduceți prenumele",
    required: true,
  },
  {
    id: "lastName",
    label: "Nume",
    name: "lastName",
    type: "text",
    placeholder: "Introduceți numele",
    required: true,
  },
  {
    id: "email",
    label: "Email",
    name: "email",
    type: "email",
    placeholder: "exemplu@email.com",
    required: true,
  },
  {
    id: "phone",
    label: "Telefon",
    name: "phone",
    type: "tel",
    placeholder: "07XX XXX XXX",
    required: false,
  },
  {
    id: "subject",
    label: "Subiect",
    name: "subject",
    type: "select",
    placeholder: "Selectați un subiect",
    required: true,
    options: [
      { value: "admitere", label: "Admitere" },
      { value: "examene", label: "Examene" },
      { value: "erasmus", label: "Erasmus+" },
      { value: "activitati", label: "Activități extracurriculare" },
      { value: "administrativ", label: "Întrebări administrative" },
      { value: "altele", label: "Alte întrebări" },
    ],
  },
  {
    id: "message",
    label: "Mesaj",
    name: "message",
    type: "textarea",
    placeholder: "Scrieți mesajul dumneavoastră...",
    required: true,
  },
];

export const contactFormInitialValues: ContactFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  consent: false,
};

export const contactFormValidation = {
  firstName: {
    required: "Prenumele este obligatoriu",
    minLength: { value: 2, message: "Prenumele trebuie să aibă minim 2 caractere" },
  },
  lastName: {
    required: "Numele este obligatoriu",
    minLength: { value: 2, message: "Numele trebuie să aibă minim 2 caractere" },
  },
  email: {
    required: "Adresa de email este obligatorie",
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
      message: "Adresa de email nu este validă",
    },
  },
  phone: {
    pattern: {
      value: /^(\+4|0)7[0-9]{8}$/,
      message: "Numărul de telefon nu este valid (ex: 07XX XXX XXX)",
    },
  },
  subject: {
    required: "Selectați un subiect",
  },
  message: {
    required: "Mesajul este obligatoriu",
    minLength: { value: 10, message: "Mesajul trebuie să aibă minim 10 caractere" },
  },
  consent: {
    required: "Trebuie să acceptați politica de confidențialitate",
  },
};