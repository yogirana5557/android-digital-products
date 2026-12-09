(function () {
    function inferSourceFromReferrer(ref) {
        if (!ref) return { source: 'landing_direct', medium: 'site' };
        try {
            const parsed = new URL(ref);
            const rawHost = (parsed.hostname || parsed.pathname.replace(/^\/+/, '').split('/')[0] || '').toLowerCase();
            const host = rawHost.replace(/^www\./, '').replace(/^m\./, '');
            if (!host || host === location.hostname.toLowerCase()) {
                return { source: 'landing_direct', medium: 'site' };
            }
            if (host === 'reddit.com' || host.endsWith('.reddit.com') || host === 'redd.it' || host.includes('com.reddit')) {
                return { source: 'reddit', medium: 'social' };
            }
            if (host.startsWith('google.') || host.includes('.google.')) {
                return { source: 'google', medium: 'organic' };
            }
            if (host === 'bing.com' || host.endsWith('.bing.com')) {
                return { source: 'bing', medium: 'organic' };
            }
            if (host === 'duckduckgo.com') {
                return { source: 'duckduckgo', medium: 'organic' };
            }
            if (host === 'linkedin.com' || host.endsWith('.linkedin.com') || host === 'lnkd.in' || host.includes('linkedin')) {
                return { source: 'linkedin', medium: 'social' };
            }
            if (host === 'facebook.com' || host.endsWith('.facebook.com') || host === 'fb.com' || host.includes('facebook')) {
                return { source: 'facebook', medium: 'social' };
            }
            if (host === 'github.com' || host.endsWith('.github.io')) {
                return { source: 'github', medium: 'referral' };
            }
            if (host === 'dev.to') {
                return { source: 'devto', medium: 'article' };
            }
            if (host.includes('medium.com')) {
                return { source: 'medium', medium: 'article' };
            }
            if (host.includes('whatsapp.com') || host === 'wa.me') {
                return { source: 'whatsapp', medium: 'community' };
            }
            if (host === 't.co' || host === 'x.com' || host === 'twitter.com') {
                return { source: 'x', medium: 'social' };
            }
            return { source: host, medium: 'referral' };
        } catch (e) {
            return { source: 'landing_direct', medium: 'site' };
        }
    }

    const scriptEl = document.currentScript;
    const defaultCampaign = (scriptEl && scriptEl.getAttribute('data-default-campaign')) || 'seo_sample';
    const params = new URLSearchParams(window.location.search);
    let source = params.get('utm_source') || params.get('ref');
    let medium = params.get('utm_medium');
    let campaign = params.get('utm_campaign');

    try {
        if (source) {
            sessionStorage.setItem('ads_utm_source', source);
            if (medium) sessionStorage.setItem('ads_utm_medium', medium);
            if (campaign) sessionStorage.setItem('ads_utm_campaign', campaign);
        } else {
            source = sessionStorage.getItem('ads_utm_source');
            medium = medium || sessionStorage.getItem('ads_utm_medium');
            campaign = campaign || sessionStorage.getItem('ads_utm_campaign');
        }
    } catch (e) {}

    if (!source) {
        const inferred = inferSourceFromReferrer(document.referrer);
        source = inferred.source;
        medium = medium || inferred.medium;
    }
    medium = medium || 'referral';
    campaign = campaign || defaultCampaign;

    document.querySelectorAll('a[href*="yogirana.gumroad.com"]').forEach((anchor) => {
        try {
            const url = new URL(anchor.href);
            if (!url.searchParams.has('utm_source')) url.searchParams.set('utm_source', source);
            if (!url.searchParams.has('utm_medium')) url.searchParams.set('utm_medium', medium);
            if (!url.searchParams.has('utm_campaign')) url.searchParams.set('utm_campaign', campaign);
            if (!url.searchParams.has('utm_content')) {
                const slugMatch = url.pathname.match(/\/l\/([^/?#]+)/);
                url.searchParams.set('utm_content', slugMatch ? slugMatch[1] : 'store');
            }
            anchor.href = url.toString();
        } catch (e) {}
    });
})();
