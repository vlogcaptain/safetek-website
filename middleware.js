import settings from './maintenance.config.js';

export const config = { runtime: 'nodejs' };

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ESCAPES[char]);

const isPassThrough = pathname => settings.passThrough.some(
    path => path.endsWith('/') ? pathname.startsWith(path) : pathname === path
);

const renderPage = () => {
    const { page, contacts, verificationMeta } = settings;

    const metaTags = Object.entries(verificationMeta)
        .map(([name, content]) => `<meta name="${escapeHtml(name)}" content="${escapeHtml(content)}"/>`)
        .join('\n    ');
    const messages = page.messages
        .map(message => `<p class="section-desc">${escapeHtml(message)}</p>`)
        .join('\n        ');
    const buttons = contacts
        .map(({ label, href, style, newTab }) =>
            `<a href="${escapeHtml(href)}" class="btn ${escapeHtml(style)}"${newTab ? ' target="_blank" rel="noopener"' : ''}>${escapeHtml(label)}</a>`)
        .join('\n            ');

    // 색상, 글꼴, 버튼은 기존 스타일시트를 그대로 사용하고 배치만 정의
    return `<!DOCTYPE html>
<html lang="${escapeHtml(page.lang)}">
<head>
    <meta charset="utf-8"/>
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>${escapeHtml(page.title)}</title>
    ${metaTags}
    <link rel="stylesheet" href="${escapeHtml(page.stylesheet)}"/>
    <link rel="icon" href="${escapeHtml(page.logo.src)}" type="image/png"/>
    <style>
        .maintenance { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 40px 24px; text-align: center; word-break: keep-all; }
        .maintenance-logo { max-height: 64px; margin-bottom: 40px; }
        .maintenance-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 32px; }
    </style>
</head>
<body>
    <main class="maintenance">
        <img src="${escapeHtml(page.logo.src)}" alt="${escapeHtml(page.logo.alt)}" class="maintenance-logo"/>
        <h1 class="section-title">${escapeHtml(page.heading)}</h1>
        ${messages}
        <div class="maintenance-actions">
            ${buttons}
        </div>
    </main>
</body>
</html>
`;
};

export default function middleware(request) {
    // 반환값이 없으면 Vercel이 기존 파일을 그대로 응답
    if (!settings.enabled || isPassThrough(new URL(request.url).pathname)) return;

    return new Response(request.method === 'HEAD' ? null : renderPage(), {
        status: 503,
        headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'no-store',
            'Retry-After': String(settings.retryAfterSeconds)
        }
    });
}
