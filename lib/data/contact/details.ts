export interface ContactDetail {
  id: string;
  label: string;
  value: string;
  href?: string;
  icon: string;
}

export interface DepartmentContact {
  id: string;
  department: string;
  person: string;
  email: string;
  phone: string;
  schedule: string;
}

export const contactDetails: ContactDetail[] = [
  {
    id: "1",
    label: "Adresă",
    value: "Str. Anghel Saligny, Nr. 1, Cernavodă, Județul Constanța",
    icon: "MapPin",
  },
  {
    id: "2",
    label: "Telefon",
    value: "+40 241 123 456",
    href: "tel:+40241123456",
    icon: "Phone",
  },
  {
    id: "3",
    label: "Email",
    value: "contact@liceulanghelsaligny.ro",
    href: "mailto:contact@liceulanghelsaligny.ro",
    icon: "Mail",
  },
];

export const departments: DepartmentContact[] = [
  {
    id: "1",
    department: "Secretariat",
    person: "Maria Georgescu",
    email: "secretariat@liceulanghelsaligny.ro",
    phone: "+40 241 123 457",
    schedule: "Luni - Vineri: 08:00 - 16:00",
  },
  {
    id: "2",
    department: "Directorat",
    person: "Prof. Dr. Elena Marinescu",
    email: "director@liceulanghelsaligny.ro",
    phone: "+40 241 123 456",
    schedule: "Luni - Joi: 10:00 - 14:00",
  },
];