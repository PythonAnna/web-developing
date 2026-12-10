export function isValidPhone(rawPhone: string): boolean{
    const cleaned = rawPhone.replace(/[\s()-]/g, '');
    return /^(\+7|8)\d{10}$/.test(cleaned);
}

export function escapeHtml(text: string): string {
    return text
        .trim()
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}