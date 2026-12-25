// Every link to a page or a file goes through here, so that the site works in a folder as well as at a root.
export const at = (path) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
