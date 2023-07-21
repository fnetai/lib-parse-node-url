"use strict";

import parseUrl from "url-parse";

export default ({ url, parser, baseUrl } = {}) => {

    if (!url) return null;

    const parsed = baseUrl ? parseUrl(url, baseUrl, parser) : parseUrl(url, parser);

    return parsed;
}