export const SITE_ORIGIN = "https://www.2xwin.com.hk";

/** Confirmed NAP. Do not add opening hours or extra phone numbers. */
export const LEGAL_NAME = "Double Win Marketing HK Limited／雙贏營銷香港有限公司";
export const PHONE_DIGITS = "85252232817";
export const PHONE_DISPLAY = "+852 5223 2817";
export const BUSINESS_ADDRESS =
	"Room 1003, 10/F, Office Tower Two, Grand Plaza, 625-639 Nathan Rd, Mong Kok, Kowloon";
export const GBP_URL = "https://share.google/sgANCXWx2fL8VlZAn";
export const FACEBOOK_URL = "https://www.facebook.com/2xwin.marketing";
export const INSTAGRAM_URL = "https://www.instagram.com/2xwin.marketing";
export const THREADS_URL = "https://www.threads.com/@2xwin.marketing";

const SAME_AS = [FACEBOOK_URL, INSTAGRAM_URL, THREADS_URL, GBP_URL];

function postalAddress() {
	return {
		"@type": "PostalAddress",
		streetAddress: "Room 1003, 10/F, Office Tower Two, Grand Plaza, 625-639 Nathan Rd",
		addressLocality: "Mong Kok",
		addressRegion: "Kowloon",
		addressCountry: "HK",
	};
}

export const DEFAULT_DESCRIPTION =
	"幫香港中小企睇清 Meta 廣告點樣運作：可以用客戶自己嘅帳戶投放，亦可以用公司帳戶代投；兩種收費唔同，亦唔係每個客都適合用自己帳戶。用客戶帳戶時，會入該帳戶操作，預算同數據留喺客戶手上。雙贏營銷由商業分析講到投放節奏，唔靠花巧術語，亦唔靠死約。合作前可以先做診斷，唔保證做完就有客。未寫明嘅服務，網站就唔當係而家提供緊。";

export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/og.jpg`;

/** Production canonical, independent of the GitHub Pages `base` used in some builds. */
export function canonicalUrl(pathname: string): string {
	const base = import.meta.env.BASE_URL || "/";
	const basePrefix = base.endsWith("/") ? base.slice(0, -1) : base;
	let path = pathname || "/";

	if (basePrefix && basePrefix !== "/" && (path === basePrefix || path.startsWith(`${basePrefix}/`))) {
		path = path.slice(basePrefix.length) || "/";
	}

	if (!path.startsWith("/")) path = `/${path}`;
	if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);

	return path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;
}

export function jsonLd(data: unknown): string {
	return JSON.stringify(data).replace(/</g, "\\u003c");
}

export interface BreadcrumbItem {
	name: string;
	/** Site path such as `/faq`. JSON-LD resolves it to the www canonical URL. */
	path: string;
}

/** BreadcrumbList for a real trail. Every `path` must already exist on the site. */
export function breadcrumbListSchema(items: BreadcrumbItem[]) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: items.map((item, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: item.name,
			item: canonicalUrl(item.path),
		})),
	};
}

/** WebSite node. Publisher points at the Organization already emitted by Layout. */
export function websiteSchema() {
	return {
		"@context": "https://schema.org",
		"@type": "WebSite",
		"@id": `${SITE_ORIGIN}/#website`,
		name: "Double Win Marketing",
		url: `${SITE_ORIGIN}/`,
		inLanguage: "zh-HK",
		publisher: { "@id": `${SITE_ORIGIN}/#organization` },
	};
}

/** Public author page. The visible name is Jacky Ma; do not add another personal name. */
export const AUTHOR_PAGE_PATH = "/about/author";

/**
 * Person node for Jacky Ma. Job title follows the mission page（創辦人）.
 * The homepage「Meta 官方認證」badge is the company, so this node has no credential.
 */
export function authorPerson() {
	const url = `${SITE_ORIGIN}${AUTHOR_PAGE_PATH}`;
	return {
		"@type": "Person" as const,
		"@id": `${url}#person`,
		name: "Jacky Ma",
		url,
		jobTitle: "創辦人",
		worksFor: { "@id": `${SITE_ORIGIN}/#organization` },
	};
}

/**
 * BlogPosting for an existing post. Author is Jacky Ma (see /about/author).
 * dateModified must match the visible「最後更新」: the recorded revision when
 * the page has one, otherwise the publish date.
 */
export function blogPostingSchema(post: {
	headline: string;
	description: string;
	url: string;
	image: string;
	datePublished: string;
	dateModified?: string;
}) {
	return {
		"@context": "https://schema.org",
		"@type": "BlogPosting",
		headline: post.headline,
		description: post.description,
		image: post.image,
		datePublished: post.datePublished,
		...(post.dateModified ? { dateModified: post.dateModified } : {}),
		author: authorPerson(),
		publisher: { "@id": `${SITE_ORIGIN}/#organization` },
		mainEntityOfPage: {
			"@type": "WebPage",
			"@id": post.url,
		},
		url: post.url,
		inLanguage: "zh-HK",
	};
}

export function faqPageSchema(items: { question: string; answer: string }[]) {
	return {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: items.map((item) => ({
			"@type": "Question",
			name: item.question,
			acceptedAnswer: {
				"@type": "Answer",
				text: item.answer,
			},
		})),
	};
}

/** HowTo for an existing page. Do not add cost, duration, or outcome guarantees. */
export function howToSchema(howto: {
	name: string;
	description: string;
	url?: string;
	steps: { name: string; text: string }[];
}) {
	return {
		"@context": "https://schema.org",
		"@type": "HowTo",
		name: howto.name,
		description: howto.description,
		inLanguage: "zh-HK",
		...(howto.url ? { url: howto.url } : {}),
		step: howto.steps.map((step, index) => ({
			"@type": "HowToStep",
			position: index + 1,
			name: step.name,
			text: step.text,
		})),
	};
}

export function organizationSchema() {
	return {
		"@context": "https://schema.org",
		"@type": "Organization",
		"@id": `${SITE_ORIGIN}/#organization`,
		name: LEGAL_NAME,
		alternateName: ["Double Win Marketing", "2xWin"],
		url: `${SITE_ORIGIN}/`,
		logo: `${SITE_ORIGIN}/logo.png`,
		telephone: PHONE_DISPLAY,
		description: "幫中小企擺脫黑箱 Agency，用透明 Meta 廣告穩陣放大生意。",
		address: postalAddress(),
		sameAs: SAME_AS,
		contactPoint: {
			"@type": "ContactPoint",
			telephone: PHONE_DISPLAY,
			contactType: "customer service",
			areaServed: "HK",
			availableLanguage: ["en", "zh-Hant"],
		},
	};
}

export function localBusinessSchema() {
	return {
		"@context": "https://schema.org",
		"@type": "LocalBusiness",
		"@id": `${SITE_ORIGIN}/#localbusiness`,
		name: LEGAL_NAME,
		url: `${SITE_ORIGIN}/`,
		logo: `${SITE_ORIGIN}/logo.png`,
		image: `${SITE_ORIGIN}/logo.png`,
		telephone: PHONE_DISPLAY,
		address: postalAddress(),
		sameAs: SAME_AS,
		parentOrganization: { "@id": `${SITE_ORIGIN}/#organization` },
	};
}

/**
 * The only public service. No price, no discontinued services, no email.
 * Provider points at the Organization already emitted by Layout.
 */
export function metaAdsServiceSchema() {
	return {
		"@context": "https://schema.org",
		"@type": "Service",
		"@id": `${SITE_ORIGIN}/services/meta-ads#service`,
		name: "Meta 廣告投放",
		alternateName: "Meta Ads",
		serviceType: "Meta 廣告投放",
		url: `${SITE_ORIGIN}/services/meta-ads`,
		provider: { "@id": `${SITE_ORIGIN}/#organization` },
		areaServed: {
			"@type": "Country",
			name: "Hong Kong",
		},
		inLanguage: "zh-HK",
		description:
			"Meta 廣告投放。可以用客戶自己的 Meta 廣告帳戶，亦可以用公司帳戶代為投放；兩種收費不同，亦不是每位客戶都適合使用自己的帳戶。使用客戶帳戶時，會在該帳戶內操作，而不是把整個帳戶轉到公司名下、只提供報告；像素、受眾與歷史數據留在客戶一方。這是合作方式，不是成效保證。",
	};
}

/**
 * Reviews already visible on the homepage. Names and bodies must be copied
 * verbatim. Do not add reviewRating, aggregateRating, or invented dates.
 * Reviewer Person nodes are only the names already shown; this is not a
 * founder or staff Person profile.
 */
export function homepageReviewsSchema(reviews: { name: string; body: string }[]) {
	return {
		"@context": "https://schema.org",
		"@graph": reviews.map((review) => ({
			"@type": "Review",
			author: {
				"@type": "Person",
				name: review.name,
			},
			reviewBody: review.body,
			itemReviewed: {
				"@type": "Organization",
				"@id": `${SITE_ORIGIN}/#organization`,
				name: LEGAL_NAME,
				url: `${SITE_ORIGIN}/`,
			},
			inLanguage: "zh-HK",
		})),
	};
}
