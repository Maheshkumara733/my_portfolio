export const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

export const telHref = (phone) => `tel:${phone.replace(/[^\d+]/g, '')}`;
