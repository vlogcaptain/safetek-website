// 리뉴얼 안내 설정. 문구와 연락처, 켜기/끄기는 이 파일에서만 바꿉니다.
// 이 파일은 웹에서 열람될 수 있으므로 비밀 정보를 넣지 마세요.
export default {
    // true: 모든 페이지에 안내 표시 / false: 기존 사이트 정상 운영
    enabled: true,

    // 검색엔진에 알리는 재방문 권장 간격(초)
    retryAfterSeconds: 86400,

    // 안내 중에도 그대로 열어 둘 경로 ('/'로 끝나면 하위 경로 전체)
    passThrough: [
        '/css/',
        '/images/',
        '/robots.txt',
        '/sitemap.xml',
        '/googled7ff1931cc7430e8.html',
        '/naver62f935605a2a3f4d006184af4befc26b.html'
    ],

    // index.html의 검색엔진 인증 태그와 같은 값
    verificationMeta: {
        'naver-site-verification': '62f935605a2a3f4d006184af4befc26b',
        'google-site-verification': 'googled7ff1931cc7430e8'
    },

    page: {
        lang: 'ko',
        title: '홈페이지 리뉴얼 중 - 세이프텍 엘리베이터 (주)',
        stylesheet: '/css/style.css',
        logo: { src: '/images/logo.png', alt: 'Safe-Tek Logo' },
        heading: '홈페이지 리뉴얼 중입니다',
        messages: [
            '더 나은 모습으로 빠른 시일 내에 찾아뵙겠습니다.',
            '상담과 문의는 정상적으로 받고 있습니다.'
        ]
    },

    contacts: [
        { label: '전화 상담 010-4171-0972', href: 'tel:+821041710972', style: 'btn-primary' },
        { label: '카카오톡 1:1 상담', href: 'https://open.kakao.com/o/stivCVBi', style: 'btn-secondary', newTab: true }
    ]
};
