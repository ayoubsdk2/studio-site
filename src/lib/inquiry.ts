/** Shared between the form and the API route so both validate the same way. */
export const projectTypes = ["Product Commercial", "Social Media Advertisement", "Brand Campaign", "AI Video Production", "Other"];
export const budgets = ["Under $300", "$300–$1,000", "$1,000–$3,000", "$3,000+"];
export const contactMethods = ["Email", "Video call", "Instagram message"];

export const fields = [
  "name", "email", "company", "link", "projectType", "budget", "description", "contactMethod",
] as const;
export type Field = (typeof fields)[number];
export type Inquiry = Record<Field, string>;

export const labels: Inquiry = {
  name: "Full Name",
  email: "Business Email",
  company: "Company / Brand",
  link: "Website or Instagram URL",
  projectType: "Type of Project",
  budget: "Estimated Budget",
  description: "Project Description",
  contactMethod: "Preferred Contact Method",
};

export function validate(data: Inquiry) {
  const errors: Partial<Inquiry> = {};
  const v = (k: Field) => data[k].trim();
  if (v("name").length < 2) errors.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("email"))) errors.email = "Enter an email address like name@company.com.";
  if (!v("company")) errors.company = "Enter your company or brand name.";
  if (v("link") && !/^(https?:\/\/)?[^\s/]+\.[^\s]{2,}$|^@[\w.]+$/.test(v("link")))
    errors.link = "Enter a web address or an @handle, or leave this empty.";
  if (!projectTypes.includes(data.projectType)) errors.projectType = "Choose a project type.";
  if (!budgets.includes(data.budget)) errors.budget = "Choose a budget range.";
  if (v("description").length < 20) errors.description = "Describe the project in at least 20 characters.";
  if (!contactMethods.includes(data.contactMethod)) errors.contactMethod = "Choose how we should reach you.";
  for (const k of fields) if (data[k].length > (k === "description" ? 4000 : 200)) errors[k] = "This is too long.";
  return errors;
}
