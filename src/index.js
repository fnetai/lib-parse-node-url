export default ({ url, base } = {}) => {
    if (!url) return null;

    if (!URL.canParse(url)) return null;

    const parsed = new URL(url, base);

    return parsed;
}